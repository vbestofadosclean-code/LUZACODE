const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");

const appSource = fs.readFileSync("app.js", "utf8");
const adapterSource = fs.readFileSync("supabase-data.js", "utf8");

assert.doesNotMatch(appSource, /payloadBytes\s*>\s*850\s*\*\s*1024/,
  "A sincronização de projectos não pode bloquear ficheiros que devem ir para Supabase Storage.");
assert.match(appSource, /maxCloudFileBytes\s*=\s*25\s*\*\s*1024\s*\*\s*1024/,
  "A sincronização deve manter o limite preventivo de 25 MB por ficheiro.");
assert.match(adapterSource, /STORAGE_INLINE_LIMIT\s*=\s*512\s*\*\s*1024/);
assert.match(adapterSource, /window\.tus\.Upload/);
assert.match(adapterSource, /chunkSize:\s*6\s*\*\s*1024\s*\*\s*1024/);

function clone(value) {
  return value == null ? value : JSON.parse(JSON.stringify(value));
}

function createFakeSupabase() {
  const tables = new Map();
  const buckets = new Map();

  function tableRows(name) {
    if (!tables.has(name)) tables.set(name, []);
    return tables.get(name);
  }

  class Query {
    constructor(table) {
      this.table = table;
      this.action = "select";
      this.filters = [];
      this.offset = 0;
      this.limit = 1000000;
      this.payload = [];
    }
    select() { return this; }
    eq(key, value) { this.filters.push({ type: "eq", key, value }); return this; }
    in(key, values) { this.filters.push({ type: "in", key, values }); return this; }
    range(start, end) {
      this.offset = Math.max(0, Number(start) || 0);
      this.limit = Math.max(0, Number(end) - this.offset + 1);
      return this;
    }
    upsert(rows) {
      this.action = "upsert";
      this.payload = Array.isArray(rows) ? rows : [rows];
      return this;
    }
    delete() { this.action = "delete"; return this; }
    matches(row) {
      return this.filters.every(filter => {
        if (filter.type === "eq") return row[filter.key] === filter.value;
        return (filter.values || []).some(value => row[filter.key] === value);
      });
    }
    async execute() {
      const rows = tableRows(this.table);
      if (this.action === "upsert") {
        for (const item of this.payload) {
          const index = rows.findIndex(row => row.id === item.id);
          if (index < 0) rows.push(clone(item));
          else rows[index] = { ...rows[index], ...clone(item) };
        }
        return { data: null, error: null };
      }
      if (this.action === "delete") {
        const remaining = rows.filter(row => !this.matches(row));
        rows.splice(0, rows.length, ...remaining);
        return { data: null, error: null };
      }
      const selected = rows.filter(row => this.matches(row))
        .slice(this.offset, this.offset + this.limit);
      return { data: clone(selected), error: null };
    }
    async maybeSingle() {
      const result = await this.execute();
      return { data: result.data[0] || null, error: result.error };
    }
    then(resolve, reject) { return this.execute().then(resolve, reject); }
  }

  const storage = {
    from(bucketName) {
      if (!buckets.has(bucketName)) buckets.set(bucketName, new Map());
      const objects = buckets.get(bucketName);
      return {
        async upload(path, blob, options = {}) {
          objects.set(path, {
            bytes: new Uint8Array(await blob.arrayBuffer()),
            contentType: options.contentType || blob.type || "application/octet-stream"
          });
          return { data: { path }, error: null };
        },
        async download(path) {
          const item = objects.get(path);
          if (!item) return { data: null, error: { message: "Object not found", statusCode: 404 } };
          return {
            data: new Blob([item.bytes], { type: item.contentType }),
            error: null
          };
        },
        async remove(paths) {
          for (const path of paths || []) objects.delete(path);
          return { data: [], error: null };
        }
      };
    }
  };

  return {
    client: {
      from(table) { return new Query(table); },
      storage,
      auth: {
        async getSession() {
          return { data: { session: { access_token: "test-token" } }, error: null };
        }
      }
    },
    tables,
    buckets
  };
}

async function main() {
  const fake = createFakeSupabase();
  const sandboxWindow = {};
  const context = {
    window: sandboxWindow,
    console,
    Blob,
    TextEncoder,
    TextDecoder,
    Uint8Array,
    ArrayBuffer,
    atob,
    btoa
  };
  vm.runInNewContext(adapterSource, context, { filename: "supabase-data.js" });
  const adapter = sandboxWindow.luzaSupabaseData.createDataAdapter(fake.client);
  assert.ok(adapter, "O adaptador Supabase deve ser criado.");

  const uid = "11111111-1111-4111-8111-111111111111";
  const projectId = "project-storage-test";
  const projectRef = adapter.collection("users").doc(uid)
    .collection("projects").doc(projectId);
  const largeText = "L".repeat(900 * 1024);
  const binaryBytes = Uint8Array.from([0, 1, 2, 127, 128, 254, 255]);
  const binaryBase64 = Buffer.from(binaryBytes).toString("base64");

  await projectRef.set({
    name: "Projecto Storage",
    language: "html",
    code: "",
    files: [
      { id: "large-text", name: "large.txt", content: largeText, size: largeText.length },
      { id: "small-binary", name: "image.png", content: binaryBase64, binary: true, mimeType: "image/png", size: binaryBytes.length },
      { id: "small-text", name: "readme.txt", content: "texto pequeno", size: 13 }
    ],
    folders: []
  });

  const projectRows = fake.tables.get("project_files") || [];
  const largeRow = projectRows.find(row => row.id === "large-text");
  const binaryRow = projectRows.find(row => row.id === "small-binary");
  const inlineRow = projectRows.find(row => row.id === "small-text");
  assert.ok(largeRow && largeRow.storage_path, "Texto maior que 512 KiB deve ser guardado no Storage.");
  assert.equal(largeRow.content, "", "Texto grande não deve ficar duplicado na coluna PostgreSQL.");
  assert.ok(binaryRow && binaryRow.storage_path, "Ficheiro binário deve ir para o bucket privado mesmo sendo pequeno.");
  assert.equal(binaryRow.content, "", "Conteúdo binário não deve ficar em Base64 na coluna PostgreSQL.");
  assert.equal(inlineRow.content, "texto pequeno", "Texto pequeno deve continuar inline.");
  assert.equal(inlineRow.storage_path, null, "Texto pequeno não precisa de objecto Storage.");

  const projectObjects = fake.buckets.get("project-files");
  assert.equal(projectObjects.size, 2, "Devem existir dois objectos no bucket project-files.");
  assert.equal((await projectRef.get()).data().files.find(file => file.id === "large-text").content, largeText,
    "O download deve reconstruir integralmente o texto grande.");
  const restoredBinary = (await projectRef.get()).data().files.find(file => file.id === "small-binary");
  assert.equal(restoredBinary.content, binaryBase64, "O download deve reconstruir o Base64 original.");
  assert.equal(restoredBinary.binary, true);

  await projectRef.set({
    files: [
      { id: "small-binary", name: "image.txt", content: "substituído por texto", binary: false, mimeType: "text/plain", size: 22 }
    ],
    folders: []
  }, { merge: true });
  assert.equal((fake.buckets.get("project-files") || new Map()).size, 0,
    "Substituir/remover os ficheiros deve limpar os objectos antigos.");
  assert.equal((fake.tables.get("project_files") || []).length, 1);
  assert.equal(fake.tables.get("project_files")[0].content, "substituído por texto");

  const repositoryId = "repository-storage-test";
  const repositoryRef = adapter.collection("users").doc(uid)
    .collection("projects").doc(projectId).collection("repository").doc(repositoryId);
  await repositoryRef.set({
    name: "Repo Storage",
    slug: "repo-storage",
    project_id: projectId,
    branches: [{ id: "main", name: "main" }]
  });
  const branchRef = repositoryRef.collection("branches").doc("main");
  await branchRef.set({ id: "main", name: "main" });
  const branchText = "R".repeat(600 * 1024);
  await branchRef.collection("files").syncSnapshot([
    { id: "branch-large", name: "large.js", content: branchText, size: branchText.length }
  ]);
  assert.equal(fake.buckets.get("repository-files").size, 1,
    "Ficheiros grandes de branches devem usar repository-files.");
  const branchFiles = await branchRef.collection("files").get();
  assert.equal(branchFiles.docs[0].data().content, branchText);

  const commitId = "commit-storage-test";
  const commitRef = repositoryRef.collection("commits").doc(commitId);
  await commitRef.set({ message: "Snapshot", branch: "main", file_count: 1 });
  await commitRef.collection("files").syncSnapshot([
    { id: "commit-binary", name: "asset.bin", content: binaryBase64, binary: true, mimeType: "application/octet-stream", size: binaryBytes.length }
  ]);
  const commitRow = (fake.tables.get("repository_commit_files") || [])[0];
  assert.ok(commitRow && commitRow.storage_path && commitRow.storage_path.includes("/commits/" + commitId + "/"),
    "O commit deve ter um objecto Storage próprio e imutável.");
  const commitFiles = await commitRef.collection("files").get();
  assert.equal(commitFiles.docs[0].data().content, binaryBase64);

  await repositoryRef.delete();
  assert.equal((fake.buckets.get("repository-files") || new Map()).size, 0,
    "Eliminar o repositório deve limpar ficheiros de branches e snapshots.");
  console.log("Supabase Storage: projectos, branches, commits, recuperação, substituição e limpeza — testes aprovados.");
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
