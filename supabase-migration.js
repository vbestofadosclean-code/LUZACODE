/* LUZACODE · Migração Firestore → Supabase
 * Mantém Firebase Auth temporariamente e migra os dados da conta autenticada.
 * O cliente só usa a chave publishable; a service_role permanece na Edge Function.
 */
(() => {
  "use strict";

  const SUPABASE_URL = "https://axamxkavspcyxdjfqgsb.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_ppGEE2k6Vovl0JObhF9Sqw_0wCNURVN";
  const DATA_ENDPOINT = SUPABASE_URL + "/functions/v1/luzacode-data";
  const legacyFirestoreDb = firestoreDb || null;
  const migratedInThisPage = new Set();

  function cloneJson(value) {
    if (value === undefined || value === null) return value;
    return JSON.parse(JSON.stringify(value));
  }

  function currentFirebaseUser() {
    return (typeof firebaseAuth !== "undefined" && firebaseAuth && firebaseAuth.currentUser)
      || (typeof currentUser !== "undefined" ? currentUser : null);
  }

  async function callData(payload, retry = true) {
    const user = currentFirebaseUser();
    if (!user || typeof user.getIdToken !== "function") {
      throw new Error("A sessão Firebase terminou. Entre novamente para sincronizar.");
    }
    const token = await user.getIdToken(false);
    let response = await fetch(DATA_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": SUPABASE_PUBLISHABLE_KEY,
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify(payload)
    });
    if (response.status === 401 && retry) {
      const freshToken = await user.getIdToken(true);
      response = await fetch(DATA_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": SUPABASE_PUBLISHABLE_KEY,
          "Authorization": "Bearer " + freshToken
        },
        body: JSON.stringify(payload)
      });
    }
    let result = {};
    try { result = await response.json(); } catch {}
    if (!response.ok) {
      throw new Error(result.error || ("Falha no serviço de dados (" + response.status + ")."));
    }
    return result;
  }

  function plainRecord(doc, collection, parentPath) {
    return {
      collection,
      parent_path: parentPath || "",
      id: String(doc.id),
      data: cloneJson(doc.data() || {})
    };
  }

  async function collectSnapshot(ref, collection, parentPath, records) {
    const snapshot = await ref.get();
    snapshot.forEach(doc => records.push(plainRecord(doc, collection, parentPath)));
    return snapshot;
  }

  async function collectRepository(repoRef, repoParentPath, records) {
    for (const kind of ["branches", "commits"]) {
      const snapshot = await repoRef.collection(kind).get();
      for (const doc of snapshot.docs) {
        records.push(plainRecord(doc, kind, repoParentPath));
        const nestedParent = repoParentPath + "/" + kind + "/" + String(doc.id);
        await collectSnapshot(doc.ref.collection("files"), "files", nestedParent, records);
        await collectSnapshot(doc.ref.collection("folders"), "folders", nestedParent, records);
      }
    }
  }

  async function exportFirebaseAccount(uid) {
    if (!legacyFirestoreDb) throw new Error("A ligação antiga do Firebase Firestore não está disponível.");
    const root = legacyFirestoreDb.collection("users").doc(String(uid));
    const records = [];

    const [projects, courseProgress, challengeProgress, legacyRepositories] = await Promise.all([
      collectSnapshot(root.collection("projects"), "projects", "", records),
      collectSnapshot(root.collection("course_progress"), "course_progress", "", records),
      collectSnapshot(root.collection("challenge_progress"), "challenge_progress", "", records),
      collectSnapshot(root.collection("repositories"), "repositories", "", records)
    ]);

    // O modelo actual guarda cada repositório dentro do projecto correspondente.
    for (const projectDoc of projects.docs) {
      const projectId = String(projectDoc.id);
      const repositoryParent = "projects/" + projectId;
      const projectRepositories = await projectDoc.ref.collection("repository").get();
      for (const repoDoc of projectRepositories.docs) {
        records.push(plainRecord(repoDoc, "repository", repositoryParent));
        const repoParent = repositoryParent + "/repository/" + String(repoDoc.id);
        await collectRepository(repoDoc.ref, repoParent, records);
      }
    }

    // Preserva também repositórios globais de versões anteriores do LUZACODE.
    for (const repoDoc of legacyRepositories.docs) {
      await collectRepository(repoDoc.ref, "repositories/" + String(repoDoc.id), records);
    }

    // Elimina duplicados por chave composta sem alterar a ordem de leitura.
    const unique = new Map();
    for (const item of records) {
      const key = [item.collection, item.parent_path, item.id].join("|");
      unique.set(key, item);
    }
    return [...unique.values()];
  }

  async function migrateAccount(user) {
    const uid = String(user?.uid || "");
    if (!uid) throw new Error("Conta Firebase inválida.");
    if (migratedInThisPage.has(uid)) return true;

    const status = await callData({ action: "migration_status" });
    if (status.state?.status === "completed") {
      migratedInThisPage.add(uid);
      return true;
    }

    if (typeof toast === "function") toast("A transferir os dados desta conta para o Supabase…");
    const records = await exportFirebaseAccount(uid);
    await callData({ action: "migration_start", total_items: records.length });

    let batch = [];
    let bytes = 0;
    let migrated = 0;
    const maxBytes = 1150 * 1024;
    const sendBatch = async () => {
      if (!batch.length) return;
      const count = batch.length;
      await callData({
        action: "migration_import",
        items: batch,
        migrated_total: migrated + count
      });
      migrated += count;
      batch = [];
      bytes = 0;
    };

    for (const item of records) {
      const itemBytes = new TextEncoder().encode(JSON.stringify(item)).byteLength;
      if (itemBytes > 900 * 1024) {
        throw new Error("Um documento desta conta excede o limite seguro de transferência. Os dados antigos continuam preservados no Firebase.");
      }
      if (batch.length >= 35 || (batch.length && bytes + itemBytes > maxBytes)) {
        await sendBatch();
      }
      batch.push(item);
      bytes += itemBytes;
    }
    await sendBatch();

    const result = await callData({
      action: "migration_finish",
      expected_items: records.length
    });
    if (!result.ok || Number(result.count) !== records.length) {
      throw new Error("A verificação final dos dados não correspondeu. O Firebase continua activo.");
    }

    migratedInThisPage.add(uid);
    if (typeof toast === "function") {
      toast("Migração concluída: " + records.length + " documento(s) verificado(s) no Supabase.");
    }
    return true;
  }

  class CompatDocumentSnapshot {
    constructor(id, exists, data) {
      this.id = String(id);
      this.exists = !!exists;
      this._data = data == null ? null : cloneJson(data);
      this.ref = null;
    }
    data() { return this._data == null ? undefined : cloneJson(this._data); }
  }

  class CompatQuerySnapshot {
    constructor(docs) {
      this.docs = docs || [];
      this.size = this.docs.length;
      this.empty = this.size === 0;
    }
    forEach(callback) { this.docs.forEach(callback); }
  }

  function storeLocation(collectionPath, uid) {
    const parts = collectionPath.map(String);
    if (parts.length < 3 || parts[0] !== "users" || parts[1] !== String(uid)) {
      throw new Error("Caminho Firestore inválido para esta conta.");
    }
    const collection = parts[parts.length - 1];
    const parentPath = parts.slice(2, -1).join("/");
    return { collection, parent_path: parentPath };
  }

  class CompatCollectionRef {
    constructor(path) {
      this.path = path.slice();
      this._orderBy = null;
      this._limit = null;
    }
    doc(id) {
      const safeId = id == null
        ? ("lc_" + (crypto.randomUUID ? crypto.randomUUID().replace(/-/g, "") : Date.now().toString(36) + Math.random().toString(36).slice(2)))
        : String(id);
      return new CompatDocumentRef(this.path.concat(safeId));
    }
    orderBy(field, direction = "asc") {
      const next = new CompatCollectionRef(this.path);
      next._orderBy = { field: String(field), direction: direction === "desc" ? "desc" : "asc" };
      next._limit = this._limit;
      return next;
    }
    limit(value) {
      const next = new CompatCollectionRef(this.path);
      next._orderBy = this._orderBy;
      next._limit = Math.max(1, Math.min(2000, Number(value) || 1));
      return next;
    }
    async get() {
      const user = currentFirebaseUser();
      if (!user) throw new Error("Não há uma sessão activa.");
      const location = storeLocation(this.path, user.uid);
      const result = await callData({
        action: "list",
        ...location,
        order_by: this._orderBy?.field || "",
        order_direction: this._orderBy?.direction || "asc",
        limit: this._limit || 2000
      });
      const docs = (result.docs || []).map(item => {
        const doc = new CompatDocumentSnapshot(item.id, true, item.data);
        doc.ref = this.doc(item.id);
        return doc;
      });
      return new CompatQuerySnapshot(docs);
    }
  }

  class CompatDocumentRef {
    constructor(path) { this.path = path.slice(); }
    collection(name) { return new CompatCollectionRef(this.path.concat(String(name))); }
    async get() {
      const user = currentFirebaseUser();
      if (!user) throw new Error("Não há uma sessão activa.");
      const id = this.path[this.path.length - 1];
      const location = storeLocation(this.path.slice(0, -1), user.uid);
      const result = await callData({ action: "get", ...location, id });
      const snapshot = new CompatDocumentSnapshot(id, result.exists, result.data);
      snapshot.ref = this;
      return snapshot;
    }
    async set(data, options = {}) {
      const user = currentFirebaseUser();
      if (!user) throw new Error("Não há uma sessão activa.");
      const id = this.path[this.path.length - 1];
      const location = storeLocation(this.path.slice(0, -1), user.uid);
      return callData({ action: "upsert", ...location, id, data: cloneJson(data || {}), merge: options.merge === true });
    }
    async delete() {
      const user = currentFirebaseUser();
      if (!user) throw new Error("Não há uma sessão activa.");
      const id = this.path[this.path.length - 1];
      const location = storeLocation(this.path.slice(0, -1), user.uid);
      return callData({ action: "delete", ...location, id });
    }
  }

  class CompatBatch {
    constructor() { this.operations = []; }
    set(ref, data, options = {}) {
      this.operations.push({
        op: "set",
        ...storeLocation(ref.path.slice(0, -1), currentFirebaseUser()?.uid || ""),
        id: ref.path[ref.path.length - 1],
        data: cloneJson(data || {}),
        merge: options.merge === true
      });
      return this;
    }
    delete(ref) {
      this.operations.push({
        op: "delete",
        ...storeLocation(ref.path.slice(0, -1), currentFirebaseUser()?.uid || ""),
        id: ref.path[ref.path.length - 1]
      });
      return this;
    }
    async commit() {
      if (!this.operations.length) return [];
      const operations = this.operations.slice();
      this.operations = [];
      const results = [];
      for (let i = 0; i < operations.length; i += 100) {
        results.push(await callData({ action: "batch", operations: operations.slice(i, i + 100) }));
      }
      return results;
    }
  }

  class SupabaseFirestoreCompat {
    collection(name) { return new CompatCollectionRef([String(name)]); }
    batch() { return new CompatBatch(); }
  }

  const supabaseFirestoreDb = new SupabaseFirestoreCompat();
  const previousLoadCloudData = loadCloudData;

  // A cópia Firebase permanece disponível até a transferência integral ser confirmada.
  loadCloudData = async function(uid) {
    if (uid && currentUser?.uid === String(uid)) {
      try {
        const complete = await migrateAccount(currentUser);
        if (complete) {
          firestoreDb = supabaseFirestoreDb;
          window.luzacodeStorageProvider = "supabase";
        }
      } catch (error) {
        console.error("Migração Firebase → Supabase não concluída:", error);
        firestoreDb = legacyFirestoreDb;
        window.luzacodeStorageProvider = "firebase";
        if (typeof toast === "function") {
          toast("A migração ainda não foi concluída. Os dados continuam a ser carregados do Firebase.");
        }
      }
    }
    return previousLoadCloudData(uid);
  };

  window.luzacodeStorageProvider = "firebase";
})();
