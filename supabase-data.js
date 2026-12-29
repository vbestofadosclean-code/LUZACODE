/* LUZACODE — camada de dados PostgreSQL/Supabase.
 * Compatibilidade temporária com a interface de referências usada pelo editor.
 * Todas as operações usam a sessão Supabase do utilizador e ficam sujeitas a RLS.
 * Nenhuma chave service_role/secret é usada ou exposta neste ficheiro.
 */
(function () {
  "use strict";

  const TABLE = {
    projects: "projects",
    projectFiles: "project_files",
    projectFolders: "project_folders",
    courses: "course_progress",
    challenges: "challenge_progress",
    repositories: "repositories",
    branches: "repository_branches",
    files: "repository_files",
    folders: "repository_folders",
    commits: "repository_commits",
    commitFiles: "repository_commit_files",
    commitFolders: "repository_commit_folders"
  };

  const now = () => new Date().toISOString();
  const asText = value => value == null ? "" : String(value);
  const asId = value => {
    const id = asText(value).trim();
    if (!id || id.length > 256 || id.includes("/") || id === "." || id === "..") {
      throw new Error("Identificador inválido para a base de dados.");
    }
    return id;
  };
  const clone = value => value == null ? value : JSON.parse(JSON.stringify(value));
  const STORAGE_BUCKETS = { project: "project-files", repository: "repository-files" };
  const STORAGE_INLINE_LIMIT = 512 * 1024;
  const STORAGE_MAX_BYTES = 100 * 1024 * 1024;

  function decodeBase64(value) {
    const input = asText(value);
    if (!input) return new Uint8Array(0);
    const binary = atob(input);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  }

  function encodeBase64(bytes) {
    let binary = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode(...bytes.subarray(i, Math.min(i + chunk, bytes.length)));
    }
    return btoa(binary);
  }

  function storagePath(uid, ...segments) {
    return [asId(uid), ...segments.map(asId)].join("/");
  }

  async function removeStoragePaths(client, bucket, paths) {
    const unique = Array.from(new Set((paths || []).filter(Boolean).map(String)));
    for (let i = 0; i < unique.length; i += 100) {
      try {
        const result = await client.storage.from(bucket).remove(unique.slice(i, i + 100));
        if (result && result.error) throw result.error;
      } catch (error) {
        console.warn("Não foi possível limpar alguns ficheiros antigos do Supabase Storage:", error);
      }
    }
  }

  async function downloadStoredBytes(client, bucket, path) {
    const result = await client.storage.from(bucket).download(path);
    if (result && result.error) {
      const error = new Error(result.error.message || "Não foi possível descarregar um ficheiro guardado.");
      error.code = result.error.statusCode || result.error.status || "";
      throw error;
    }
    if (!result || !result.data) throw new Error("O ficheiro guardado não foi encontrado no Storage.");
    return new Uint8Array(await result.data.arrayBuffer());
  }

  async function uploadStoredBytes(client, bucket, path, bytes, file, mimeType) {
    const type = asText(mimeType || file.mimeType || "application/octet-stream").slice(0, 255);
    if (bytes.byteLength > STORAGE_MAX_BYTES) {
      throw new Error("O ficheiro “" + asText(file.name || "sem nome") + "” ultrapassa o limite de 100 MB do armazenamento.");
    }
    const blob = new Blob([bytes], { type: type });
    if (bytes.byteLength > 6 * 1024 * 1024) {
      if (!window.tus || typeof window.tus.Upload !== "function") {
        throw new Error("O carregador de ficheiros grandes não está disponível. Actualize a página e tente novamente.");
      }
      const sessionResult = await client.auth.getSession();
      if (sessionResult && sessionResult.error) throw sessionResult.error;
      const token = sessionResult && sessionResult.data && sessionResult.data.session && sessionResult.data.session.access_token;
      if (!token) throw new Error("A sessão expirou. Entre novamente para guardar ficheiros grandes.");
      let fingerprintTime = 0;
      try {
        const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
        for (let i = 0; i < 6; i++) fingerprintTime = fingerprintTime * 256 + digest[i];
      } catch {
        fingerprintTime = Number(file.lastModified) || Date.now();
      }
      const uploadName = (asText(file.name || "ficheiro.bin") + "__" + path.replace(/\\//g, "_")).slice(0, 240);
      const uploadFile = new File([blob], uploadName, {
        type: type,
        lastModified: fingerprintTime
      });
      const endpoint = "https://axamxkavspcyxdjfqgsb.storage.supabase.co/storage/v1/upload/resumable";
      await new Promise((resolve, reject) => {
        const upload = new window.tus.Upload(uploadFile, {
          endpoint: endpoint,
          retryDelays: [0, 3000, 5000, 10000, 20000],
          headers: {
            authorization: "Bearer " + token,
            "x-upsert": "true"
          },
          uploadDataDuringCreation: true,
          removeFingerprintOnSuccess: true,
          chunkSize: 6 * 1024 * 1024,
          metadata: {
            bucketName: bucket,
            objectName: path,
            contentType: type,
            cacheControl: "3600"
          },
          onError: reject,
          onSuccess: resolve
        });
        upload.findPreviousUploads().then(previous => {
          if (previous && previous.length) upload.resumeFromPreviousUpload(previous[0]);
          upload.start();
        }).catch(reject);
      });
      return;
    }
    const result = await client.storage.from(bucket).upload(path, blob, {
      cacheControl: "3600",
      contentType: type,
      upsert: true
    });
    if (result && result.error) {
      const error = new Error(result.error.message || "Não foi possível enviar o ficheiro para o Storage.");
      error.code = result.error.statusCode || result.error.status || "";
      throw error;
    }
  }

  async function persistFileContent(client, bucket, targetPath, file) {
    const content = asText(file.content);
    const binary = !!file.binary;
    let bytes;
    if (file.storagePath && !content) {
      bytes = await downloadStoredBytes(client, bucket, file.storagePath);
    } else {
      bytes = binary ? decodeBase64(content) : new TextEncoder().encode(content);
    }
    if (bytes.byteLength > STORAGE_MAX_BYTES) {
      throw new Error("O ficheiro “" + asText(file.name || "sem nome") + "” ultrapassa o limite de 100 MB.");
    }
    const shouldStore = binary || bytes.byteLength > STORAGE_INLINE_LIMIT || (!!file.storagePath && !content);
    if (!shouldStore) {
      return { content: content, storagePath: null, sizeBytes: bytes.byteLength };
    }
    if (file.storagePath !== targetPath || content || !file.storagePath) {
      await uploadStoredBytes(client, bucket, targetPath, bytes, file, file.mimeType);
    }
    return { content: "", storagePath: targetPath, sizeBytes: bytes.byteLength };
  }

  const ensureResult = result => {
    if (result && result.error) {
      const error = new Error(result.error.message || "A operação Supabase falhou.");
      error.code = result.error.code;
      error.details = result.error.details;
      error.hint = result.error.hint;
      throw error;
    }
    return result ? result.data : null;
  };

  function applyFilters(query, filters) {
    for (const [key, value] of Object.entries(filters || {})) {
      query = Array.isArray(value) ? query.in(key, value) : query.eq(key, value);
    }
    return query;
  }

  async function readRows(client, table, filters, columns) {
    const rows = [];
    const pageSize = 500;
    for (let offset = 0; offset < 1000000; offset += pageSize) {
      let query = client.from(table).select(columns || "*");
      query = applyFilters(query, filters);
      const result = await query.range(offset, offset + pageSize - 1);
      const page = ensureResult(result) || [];
      rows.push(...page);
      if (page.length < pageSize) return rows;
    }
    throw new Error("A consulta ultrapassou o limite de segurança de paginação.");
  }

  async function readOne(client, table, filters) {
    let query = client.from(table).select("*");
    query = applyFilters(query, filters);
    return ensureResult(await query.maybeSingle());
  }

  async function upsertRows(client, table, rows, conflict) {
    const items = (rows || []).filter(Boolean);
    for (let i = 0; i < items.length; i += 100) {
      const result = await client.from(table).upsert(items.slice(i, i + 100), {
        onConflict: conflict || "id"
      });
      ensureResult(result);
    }
  }

  function sortParentsFirst(items, idKey, parentKey) {
    const byId = new Map((items || []).map(item => [String(item[idKey]), item]));
    const done = new Set();
    const active = new Set();
    const output = [];
    function visit(item) {
      const id = String(item[idKey]);
      if (done.has(id)) return;
      if (active.has(id)) {
        item[parentKey] = null;
        return;
      }
      active.add(id);
      const parentId = item[parentKey] == null ? "" : String(item[parentKey]);
      const parent = parentId ? byId.get(parentId) : null;
      if (parent && parent !== item) visit(parent);
      else if (parentId && !parent) item[parentKey] = null;
      active.delete(id);
      if (!done.has(id)) {
        done.add(id);
        output.push(item);
      }
    }
    (items || []).forEach(visit);
    return output;
  }

  async function syncRows(client, table, scope, desiredRows, hierarchical, storageBucket) {
    const rows = (desiredRows || []).filter(Boolean);
    const ordered = hierarchical
      ? sortParentsFirst(rows, "id", "parent_folder_id")
      : rows;
    const existing = await readRows(client, table, scope, storageBucket ? "id,storage_path" : "id");
    const desiredIds = new Set(ordered.map(row => String(row.id)));
    await upsertRows(client, table, ordered, "id");
    const stale = existing.map(row => String(row.id)).filter(id => !desiredIds.has(id));
    for (let i = 0; i < stale.length; i += 100) {
      let query = client.from(table).delete();
      query = applyFilters(query, scope);
      const result = await query.in("id", stale.slice(i, i + 100));
      ensureResult(result);
    }
    if (storageBucket) {
      const currentPaths = new Set(ordered.map(row => row.storage_path).filter(Boolean).map(String));
      const obsoletePaths = existing.map(row => row.storage_path).filter(path => path && !currentPaths.has(String(path)));
      await removeStoragePaths(client, storageBucket, obsoletePaths);
    }
  }

  async function mapProjectFile(client, file, uid, projectId) {
    const id = asId(file.id);
    const mimeType = asText(file.mimeType || (file.binary ? "application/octet-stream" : "text/plain")).slice(0, 255);
    const targetPath = storagePath(uid, projectId, "files", id);
    const stored = await persistFileContent(client, STORAGE_BUCKETS.project, targetPath, file);
    return {
      id: id,
      project_id: projectId,
      owner_id: uid,
      name: asText(file.name || "ficheiro.txt").slice(0, 255),
      parent_folder_id: file.parentId == null ? null : asText(file.parentId),
      content: stored.content,
      storage_path: stored.storagePath,
      is_binary: !!file.binary,
      mime_type: mimeType,
      size_bytes: Math.max(0, Number(file.size) || stored.sizeBytes),
      sort_order: Number(file.order) || 0,
      updated_at: asText(file.updatedAt || now())
    };
  }

  function mapProjectFolder(folder, uid, projectId) {
    return {
      id: asId(folder.id),
      project_id: projectId,
      owner_id: uid,
      name: asText(folder.name || "Pasta").slice(0, 255),
      parent_folder_id: folder.parentId == null ? null : asText(folder.parentId),
      sort_order: Number(folder.order) || 0,
      updated_at: asText(folder.updatedAt || now())
    };
  }

  async function fromProjectFile(client, row) {
    const file = {
      id: String(row.id),
      name: row.name,
      parentId: row.parent_folder_id || null,
      content: asText(row.content),
      storagePath: row.storage_path || null,
      binary: !!row.is_binary,
      mimeType: row.mime_type || (row.is_binary ? "application/octet-stream" : "text/plain"),
      size: Number(row.size_bytes) || 0,
      order: Number(row.sort_order) || 0,
      updatedAt: row.updated_at || ""
    };
    if (file.storagePath) {
      const bytes = await downloadStoredBytes(client, STORAGE_BUCKETS.project, file.storagePath);
      file.content = file.binary ? encodeBase64(bytes) : new TextDecoder("utf-8").decode(bytes);
      file.size = bytes.byteLength;
    }
    return file;
  }

  function fromProjectFolder(row) {
    return {
      id: String(row.id),
      name: row.name,
      parentId: row.parent_folder_id || null,
      order: Number(row.sort_order) || 0,
      updatedAt: row.updated_at || ""
    };
  }

  async function syncProjectTree(client, uid, projectId, files, folders) {
    const folderRows = (folders || []).map(folder => mapProjectFolder(folder, uid, projectId));
    const fileRows = await Promise.all((files || []).map(file => mapProjectFile(client, file, uid, projectId)));
    await syncRows(client, TABLE.projectFolders, { owner_id: uid, project_id: projectId }, folderRows, true);
    await syncRows(client, TABLE.projectFiles, { owner_id: uid, project_id: projectId }, fileRows, false, STORAGE_BUCKETS.project);
  }

  async function loadProjectTree(client, uid, projectId) {
    const [files, folders] = await Promise.all([
      readRows(client, TABLE.projectFiles, { owner_id: uid, project_id: projectId }),
      readRows(client, TABLE.projectFolders, { owner_id: uid, project_id: projectId })
    ]);
    files.sort((a, b) => Number(a.sort_order) - Number(b.sort_order));
    folders.sort((a, b) => Number(a.sort_order) - Number(b.sort_order));
    return {
      files: await Promise.all(files.map(row => fromProjectFile(client, row))),
      folders: folders.map(fromProjectFolder)
    };
  }

  function projectData(row, tree) {
    return {
      name: row.name,
      description: row.description || "",
      language: row.primary_language || "html",
      code: row.source_code || "",
      files: tree.files || [],
      folders: tree.folders || [],
      favorite: !!row.favorite,
      updated_at: row.updated_at || row.created_at || now(),
      created_at: row.created_at || row.updated_at || now()
    };
  }

  async function loadProjects(client, uid) {
    const [projects, files, folders] = await Promise.all([
      readRows(client, TABLE.projects, { owner_id: uid }),
      readRows(client, TABLE.projectFiles, { owner_id: uid }),
      readRows(client, TABLE.projectFolders, { owner_id: uid })
    ]);
    const fileMap = new Map();
    const folderMap = new Map();
    const loadedFiles = await Promise.all(files.map(row => fromProjectFile(client, row)));
    for (let i = 0; i < files.length; i++) {
      const key = String(files[i].project_id);
      if (!fileMap.has(key)) fileMap.set(key, []);
      fileMap.get(key).push(loadedFiles[i]);
    }
    for (const row of folders) {
      const key = String(row.project_id);
      if (!folderMap.has(key)) folderMap.set(key, []);
      folderMap.get(key).push(fromProjectFolder(row));
    }
    return projects.map(row => {
      const id = String(row.id);
      const tree = {
        files: (fileMap.get(id) || []).sort((a, b) => a.order - b.order),
        folders: (folderMap.get(id) || []).sort((a, b) => a.order - b.order)
      };
      return { id: id, data: projectData(row, tree) };
    });
  }

  async function mapRepositoryFile(client, file, uid, repositoryId, branchId, commitId) {
    const id = asId(file.id);
    const mimeType = asText(file.mimeType || (file.binary ? "application/octet-stream" : "text/plain")).slice(0, 255);
    const targetPath = commitId
      ? storagePath(uid, repositoryId, "commits", commitId, id)
      : storagePath(uid, repositoryId, "branches", branchId, id);
    const stored = await persistFileContent(client, STORAGE_BUCKETS.repository, targetPath, file);
    const row = {
      id: id,
      repository_id: repositoryId,
      owner_id: uid,
      name: asText(file.name || "ficheiro.txt").slice(0, 255),
      parent_folder_id: file.parentId == null ? null : asText(file.parentId),
      content: stored.content,
      storage_path: stored.storagePath,
      is_binary: !!file.binary,
      mime_type: mimeType,
      size_bytes: Math.max(0, Number(file.size) || stored.sizeBytes),
      sort_order: Number(file.order) || 0,
    };
    if (commitId) {
      row.commit_id = commitId;
    } else {
      row.branch_id = branchId;
      row.updated_at = asText(file.updatedAt || now());
    }
    return row;
  }

  function mapRepositoryFolder(folder, uid, repositoryId, branchId, commitId) {
    const row = {
      id: asId(folder.id),
      repository_id: repositoryId,
      owner_id: uid,
      name: asText(folder.name || "Pasta").slice(0, 255),
      parent_folder_id: folder.parentId == null ? null : asText(folder.parentId),
      sort_order: Number(folder.order) || 0
    };
    if (commitId) {
      row.commit_id = commitId;
    } else {
      row.branch_id = branchId;
      row.updated_at = asText(folder.updatedAt || now());
    }
    return row;
  }

  async function fromRepositoryFile(client, row) {
    const file = {
      id: String(row.id),
      name: row.name,
      parentId: row.parent_folder_id || null,
      content: asText(row.content),
      storagePath: row.storage_path || null,
      binary: !!row.is_binary,
      mimeType: row.mime_type || (row.is_binary ? "application/octet-stream" : "text/plain"),
      size: Number(row.size_bytes) || 0,
      order: Number(row.sort_order) || 0,
      updatedAt: row.updated_at || ""
    };
    if (file.storagePath) {
      const bytes = await downloadStoredBytes(client, STORAGE_BUCKETS.repository, file.storagePath);
      file.content = file.binary ? encodeBase64(bytes) : new TextDecoder("utf-8").decode(bytes);
      file.size = bytes.byteLength;
    }
    return file;
  }

  function fromRepositoryFolder(row) {
    return {
      id: String(row.id),
      name: row.name,
      parentId: row.parent_folder_id || null,
      order: Number(row.sort_order) || 0,
      updatedAt: row.updated_at || ""
    };
  }

  async function loadRepositoryRows(client, table, filters, mapper) {
    const rows = await readRows(client, table, filters);
    rows.sort((a, b) => Number(a.sort_order) - Number(b.sort_order));
    return rows.map(mapper);
  }

  function slugify(value) {
    return asText(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .toLowerCase().trim().replace(/[^a-z0-9._-]+/g, "-")
      .replace(/^-+|-+$/g, "").slice(0, 80) || "repositorio";
  }

  function parsePath(segments, expectedCollection) {
    if (segments[0] !== "users" || !segments[1]) {
      throw new Error("Caminho de dados não suportado.");
    }
    const uid = asId(segments[1]);
    if (segments[2] === "projects") {
      if (segments.length === 3 && expectedCollection) return { type: "projects", uid: uid };
      if (segments.length === 4 && !expectedCollection) return { type: "project", uid: uid, projectId: asId(segments[3]) };
      if (segments[4] === "repository" && segments.length === 5 && expectedCollection) {
        return { type: "projectRepositories", uid: uid, projectId: asId(segments[3]) };
      }
      if (segments[4] === "repository" && segments.length === 6 && !expectedCollection) {
        return { type: "repository", uid: uid, projectId: asId(segments[3]), repositoryId: asId(segments[5]) };
      }
      if (segments[4] === "repository" && segments.length === 7 && expectedCollection) {
        const base = { uid: uid, projectId: asId(segments[3]), repositoryId: asId(segments[5]) };
        if (segments[6] === "branches") return Object.assign({ type: "branches" }, base);
        if (segments[6] === "commits") return Object.assign({ type: "commits" }, base);
      }
      if (segments[4] === "repository" && segments.length === 8 && !expectedCollection) {
        const base = { uid: uid, projectId: asId(segments[3]), repositoryId: asId(segments[5]) };
        if (segments[6] === "branches") return Object.assign({ type: "branch", branchId: asId(segments[7]) }, base);
        if (segments[6] === "commits") return Object.assign({ type: "commit", commitId: asId(segments[7]) }, base);
      }
      if (segments[4] === "repository" && segments.length === 9 && expectedCollection) {
        const base = { uid: uid, projectId: asId(segments[3]), repositoryId: asId(segments[5]) };
        if (segments[6] === "branches" && ["files", "folders"].includes(segments[8])) {
          return Object.assign({ type: segments[8] === "files" ? "branchFiles" : "branchFolders", branchId: asId(segments[7]) }, base);
        }
        if (segments[6] === "commits" && ["files", "folders"].includes(segments[8])) {
          return Object.assign({ type: segments[8] === "files" ? "commitFiles" : "commitFolders", commitId: asId(segments[7]) }, base);
        }
      }
    }
    if (segments[2] === "course_progress") {
      if (segments.length === 3 && expectedCollection) return { type: "courseProgress", uid: uid };
      if (segments.length === 4 && !expectedCollection) return { type: "course", uid: uid, courseId: asId(segments[3]) };
    }
    if (segments[2] === "challenge_progress") {
      if (segments.length === 3 && expectedCollection) return { type: "challengeProgress", uid: uid };
      if (segments.length === 4 && !expectedCollection) return { type: "challenge", uid: uid, challengeId: asId(segments[3]) };
    }
    throw new Error("Caminho de dados ainda não implementado: " + segments.join("/"));
  }

  function docSnapshot(id, value) {
    const exists = value !== null && value !== undefined;
    const data = exists ? clone(value) : null;
    return {
      id: String(id),
      exists: exists,
      data: function () { return exists ? clone(data) : undefined; }
    };
  }

  function collectionSnapshot(items) {
    const docs = (items || []).map(item => docSnapshot(item.id, item.data));
    return {
      docs: docs,
      size: docs.length,
      empty: docs.length === 0,
      forEach: function (callback) { docs.forEach(callback); }
    };
  }

  function sortAndLimit(items, orderBy, limit) {
    let output = items.slice();
    if (orderBy) {
      const field = orderBy.field;
      const factor = orderBy.direction === "desc" ? -1 : 1;
      output.sort((a, b) => {
        const left = a.data && a.data[field];
        const right = b.data && b.data[field];
        if (left == null && right == null) return 0;
        if (left == null) return 1;
        if (right == null) return -1;
        return left < right ? -factor : left > right ? factor : 0;
      });
    }
    if (Number.isFinite(limit)) output = output.slice(0, Math.max(0, limit));
    return output;
  }

  function createAdapter(client) {
    if (!client || typeof client.from !== "function") return null;

    async function getProjectDoc(uid, projectId) {
      const row = await readOne(client, TABLE.projects, { owner_id: uid, id: projectId });
      if (!row) return null;
      const tree = await loadProjectTree(client, uid, projectId);
      return projectData(row, tree);
    }

    async function getRepositoryBranches(uid, repositoryId) {
      const rows = await readRows(client, TABLE.branches, { owner_id: uid, repository_id: repositoryId });
      return rows.map(row => ({
        id: String(row.id),
        name: row.name,
        head_commit_id: row.head_commit_id || "",
        created_at: row.created_at,
        updated_at: row.updated_at
      }));
    }

    async function mapCommitRow(row, uid) {
      const branch = await readOne(client, TABLE.branches, {
        owner_id: uid, repository_id: row.repository_id, id: row.branch_id
      });
      return {
        message: row.message,
        branch: branch?.name || "main",
        parent_commit_id: row.parent_commit_id || "",
        created_at: row.created_at,
        file_count: Number(row.file_count) || 0,
        author: row.author || "Conta LUZACODE"
      };
    }

    async function getDocumentData(path) {
      const p = parsePath(path, false);
      if (p.type === "project") return getProjectDoc(p.uid, p.projectId);
      if (p.type === "course") {
        const row = await readOne(client, TABLE.courses, { owner_id: p.uid, course_id: p.courseId });
        return row ? {
          course_id: row.course_id,
          exercises_completed: row.exercises_completed,
          completed_at: row.completed_at,
          progress: row.progress || {},
          updated_at: row.updated_at
        } : null;
      }
      if (p.type === "challenge") {
        const row = await readOne(client, TABLE.challenges, { owner_id: p.uid, challenge_id: p.challengeId });
        return row ? {
          challenge_id: row.challenge_id,
          completed: !!row.completed,
          completed_at: row.completed_at,
          result: row.result || {},
          updated_at: row.updated_at
        } : null;
      }
      if (p.type === "repository") {
        const row = await readOne(client, TABLE.repositories, {
          owner_id: p.uid, project_id: p.projectId, id: p.repositoryId
        });
        if (!row) return null;
        const branches = await getRepositoryBranches(p.uid, p.repositoryId);
        return {
          project_id: row.project_id,
          name: row.name,
          slug: row.slug,
          description: row.description || "",
          visibility: row.visibility || "private",
          default_branch: row.default_branch || "main",
          current_branch: row.current_branch || row.default_branch || "main",
          branches: branches,
          favorite: !!row.favorite,
          archived: !!row.archived,
          file_count: Number(row.file_count) || 0,
          commit_count: Number(row.commit_count) || 0,
          last_commit_message: row.last_commit_message || "",
          created_at: row.created_at,
          updated_at: row.updated_at
        };
      }
      if (p.type === "branch") {
        const row = await readOne(client, TABLE.branches, {
          owner_id: p.uid, repository_id: p.repositoryId, id: p.branchId
        });
        return row ? {
          id: row.id, name: row.name, head_commit_id: row.head_commit_id || "",
          created_at: row.created_at, updated_at: row.updated_at
        } : null;
      }
      if (p.type === "commit") {
        const row = await readOne(client, TABLE.commits, {
          owner_id: p.uid, repository_id: p.repositoryId, id: p.commitId
        });
        return row ? await mapCommitRow(row, p.uid) : null;
      }
      throw new Error("Leitura deste documento não suportada.");
    }

    async function getCollectionData(path) {
      const p = parsePath(path, true);
      if (p.type === "projects") return loadProjects(client, p.uid);

      if (p.type === "courseProgress") {
        const rows = await readRows(client, TABLE.courses, { owner_id: p.uid });
        return rows.map(row => ({
          id: String(row.course_id),
          data: {
            course_id: row.course_id,
            exercises_completed: Number(row.exercises_completed) || 0,
            completed_at: row.completed_at,
            progress: row.progress || {},
            updated_at: row.updated_at
          }
        }));
      }

      if (p.type === "challengeProgress") {
        const rows = await readRows(client, TABLE.challenges, { owner_id: p.uid });
        return rows.map(row => ({
          id: String(row.challenge_id),
          data: {
            challenge_id: row.challenge_id,
            completed: !!row.completed,
            completed_at: row.completed_at,
            result: row.result || {},
            updated_at: row.updated_at
          }
        }));
      }

      if (p.type === "projectRepositories") {
        const rows = await readRows(client, TABLE.repositories, {
          owner_id: p.uid, project_id: p.projectId
        });
        return Promise.all(rows.map(async row => ({
          id: String(row.id),
          data: await getDocumentData(["users", p.uid, "projects", p.projectId, "repository", row.id])
        })));
      }

      if (p.type === "branches") {
        const rows = await readRows(client, TABLE.branches, {
          owner_id: p.uid, repository_id: p.repositoryId
        });
        return rows.map(row => ({
          id: String(row.id),
          data: {
            id: row.id, name: row.name, head_commit_id: row.head_commit_id || "",
            created_at: row.created_at, updated_at: row.updated_at
          }
        }));
      }

      if (p.type === "commits") {
        let rows = await readRows(client, TABLE.commits, {
          owner_id: p.uid, repository_id: p.repositoryId
        });
        rows.sort((a, b) => asText(b.created_at).localeCompare(asText(a.created_at)));
        return Promise.all(rows.map(async row => ({
          id: String(row.id),
          data: await mapCommitRow(row, p.uid)
        })));
      }

      if (p.type === "branchFiles" || p.type === "branchFolders") {
        const files = p.type === "branchFiles";
        const rows = await readRows(client, files ? TABLE.files : TABLE.folders, {
          owner_id: p.uid, repository_id: p.repositoryId, branch_id: p.branchId
        });
        rows.sort((a, b) => Number(a.sort_order) - Number(b.sort_order));
        return Promise.all(rows.map(async row => ({
          id: String(row.id),
          data: files ? await fromRepositoryFile(client, row) : fromRepositoryFolder(row)
        })));
      }

      if (p.type === "commitFiles" || p.type === "commitFolders") {
        const files = p.type === "commitFiles";
        const rows = await readRows(client, files ? TABLE.commitFiles : TABLE.commitFolders, {
          owner_id: p.uid, repository_id: p.repositoryId, commit_id: p.commitId
        });
        rows.sort((a, b) => Number(a.sort_order) - Number(b.sort_order));
        return Promise.all(rows.map(async row => ({
          id: String(row.id),
          data: files ? await fromRepositoryFile(client, row) : fromRepositoryFolder(row)
        })));
      }
      throw new Error("Leitura desta coleção não suportada.");
    }

    async function setDocumentData(path, payload) {
      const p = parsePath(path, false);
      const data = clone(payload || {});
      if (p.type === "project") {
        const files = Array.isArray(data.files) ? data.files : null;
        const folders = Array.isArray(data.folders) ? data.folders : null;
        const code = asText(data.code || (files || []).find(file => /(^|\/)index\.html?$/i.test(file.name || ""))?.content || "");
        const row = {
          id: p.projectId,
          owner_id: p.uid,
          name: asText(data.name || "Meu projeto").trim().slice(0, 120) || "Meu projeto",
          description: asText(data.description).slice(0, 2000),
          primary_language: asText(data.language || data.primary_language || "html").slice(0, 80),
          entrypoint_path: asText(data.entrypoint_path || "index.html").slice(0, 500),
          source_code: code,
          favorite: !!data.favorite,
          archived: !!data.archived,
          created_at: asText(data.created_at || data.created || now()),
          updated_at: asText(data.updated_at || data.updated || now())
        };
        ensureResult(await client.from(TABLE.projects).upsert(row, { onConflict: "id" }));
        if (files !== null || folders !== null) {
          await syncProjectTree(client, p.uid, p.projectId, files || [], folders || []);
        }
        return true;
      }

      if (p.type === "course") {
        const row = {
          owner_id: p.uid,
          course_id: p.courseId,
          exercises_completed: Math.max(0, Number(data.exercises_completed) || 0),
          progress: data.progress && typeof data.progress === "object" ? data.progress : {},
          completed_at: data.completed_at || null,
          updated_at: asText(data.updated_at || now())
        };
        ensureResult(await client.from(TABLE.courses).upsert(row, { onConflict: "owner_id,course_id" }));
        return true;
      }

      if (p.type === "challenge") {
        const row = {
          owner_id: p.uid,
          challenge_id: p.challengeId,
          completed: !!data.completed,
          completed_at: data.completed_at || null,
          result: data.result && typeof data.result === "object" ? data.result : {},
          updated_at: asText(data.updated_at || now())
        };
        ensureResult(await client.from(TABLE.challenges).upsert(row, { onConflict: "owner_id,challenge_id" }));
        return true;
      }

      if (p.type === "repository") {
        const requestedSlug = slugify(data.slug || data.name);
        const slugConflict = await readOne(client, TABLE.repositories, {
          owner_id: p.uid, slug: requestedSlug
        });
        const safeSlug = slugConflict && String(slugConflict.id) !== p.repositoryId
          ? (requestedSlug.slice(0, 72) + "-" + p.repositoryId.slice(-6).toLowerCase())
          : requestedSlug;
        const row = {
          id: p.repositoryId,
          owner_id: p.uid,
          project_id: p.projectId,
          name: asText(data.name || "Novo repositório").slice(0, 120),
          slug: safeSlug,
          description: asText(data.description).slice(0, 2000),
          visibility: data.visibility === "public" ? "public" : "private",
          default_branch: asText(data.default_branch || data.defaultBranch || "main").slice(0, 120),
          current_branch: asText(data.current_branch || data.currentBranch || data.default_branch || data.defaultBranch || "main").slice(0, 120),
          favorite: !!data.favorite,
          archived: !!data.archived,
          file_count: Math.max(0, Number(data.file_count ?? data.fileCount) || 0),
          commit_count: Math.max(0, Number(data.commit_count ?? data.commitCount) || 0),
          last_commit_message: asText(data.last_commit_message || data.lastCommitMessage).slice(0, 500),
          created_at: asText(data.created_at || data.createdAt || now()),
          updated_at: asText(data.updated_at || data.updatedAt || now())
        };
        ensureResult(await client.from(TABLE.repositories).upsert(row, { onConflict: "id" }));
        if (Array.isArray(data.branches)) {
          const branches = data.branches.map(branch => ({
            id: asId(branch.id || slugify(branch.name)),
            repository_id: p.repositoryId,
            owner_id: p.uid,
            name: asText(branch.name || "main").slice(0, 120),
            head_commit_id: branch.headCommitId || branch.head_commit_id || null,
            is_default: asText(branch.name) === row.default_branch,
            created_at: asText(branch.createdAt || branch.created_at || now()),
            updated_at: asText(branch.updatedAt || branch.updated_at || now())
          }));
          await upsertRows(client, TABLE.branches, branches, "id");
        }
        return true;
      }

      if (p.type === "branch") {
        const row = {
          id: p.branchId,
          repository_id: p.repositoryId,
          owner_id: p.uid,
          name: asText(data.name || p.branchId).slice(0, 120),
          head_commit_id: data.head_commit_id || data.headCommitId || null,
          is_default: asText(data.name || p.branchId) === "main",
          created_at: asText(data.created_at || data.createdAt || now()),
          updated_at: asText(data.updated_at || data.updatedAt || now())
        };
        ensureResult(await client.from(TABLE.branches).upsert(row, { onConflict: "id" }));
        return true;
      }

      if (p.type === "commit") {
        const branchName = asText(data.branch || "main");
        let branch = await readOne(client, TABLE.branches, {
          owner_id: p.uid, repository_id: p.repositoryId, name: branchName
        });
        if (!branch) {
          const branchId = slugify(branchName);
          const branchRow = {
            id: branchId, repository_id: p.repositoryId, owner_id: p.uid,
            name: branchName.slice(0, 120), head_commit_id: null,
            is_default: branchName === "main", created_at: now(), updated_at: now()
          };
          ensureResult(await client.from(TABLE.branches).upsert(branchRow, { onConflict: "id" }));
          branch = branchRow;
        }
        const parentId = asText(data.parent_commit_id || data.parentCommitId || "");
        const row = {
          id: p.commitId,
          repository_id: p.repositoryId,
          branch_id: branch.id,
          owner_id: p.uid,
          parent_commit_id: parentId || null,
          message: asText(data.message || "Commit").slice(0, 500) || "Commit",
          author: asText(data.author || "Conta LUZACODE").slice(0, 120),
          file_count: Math.max(0, Number(data.file_count ?? data.fileCount) || 0),
          created_at: asText(data.created_at || data.createdAt || now())
        };
        ensureResult(await client.from(TABLE.commits).upsert(row, { onConflict: "id" }));
        return true;
      }

      throw new Error("Gravação deste documento não suportada.");
    }

    async function deleteDocumentData(path) {
      const p = parsePath(path, false);
      let table, filters;
      if (p.type === "project") {
        table = TABLE.projects; filters = { owner_id: p.uid, id: p.projectId };
      } else if (p.type === "course") {
        table = TABLE.courses; filters = { owner_id: p.uid, course_id: p.courseId };
      } else if (p.type === "challenge") {
        table = TABLE.challenges; filters = { owner_id: p.uid, challenge_id: p.challengeId };
      } else if (p.type === "repository") {
        table = TABLE.repositories; filters = { owner_id: p.uid, project_id: p.projectId, id: p.repositoryId };
      } else if (p.type === "branch") {
        table = TABLE.branches; filters = { owner_id: p.uid, repository_id: p.repositoryId, id: p.branchId };
      } else if (p.type === "commit") {
        table = TABLE.commits; filters = { owner_id: p.uid, repository_id: p.repositoryId, id: p.commitId };
      } else {
        throw new Error("Eliminação deste documento não suportada.");
      }
      let pathsToRemove = [];
      let projectPathsToRemove = [];
      let repositoryPathsToRemove = [];
      let bucketToClean = "";
      if (p.type === "project") {
        const [projectFiles, repositories] = await Promise.all([
          readRows(client, TABLE.projectFiles, { owner_id: p.uid, project_id: p.projectId }, "storage_path"),
          readRows(client, TABLE.repositories, { owner_id: p.uid, project_id: p.projectId }, "id")
        ]);
        projectPathsToRemove = projectFiles.map(row => row.storage_path);
        const repositoryIds = repositories.map(row => String(row.id));
        if (repositoryIds.length) {
          const [branchFiles, commitFiles] = await Promise.all([
            readRows(client, TABLE.files, { owner_id: p.uid, repository_id: repositoryIds }, "storage_path"),
            readRows(client, TABLE.commitFiles, { owner_id: p.uid, repository_id: repositoryIds }, "storage_path")
          ]);
          repositoryPathsToRemove = branchFiles.concat(commitFiles).map(row => row.storage_path);
        }
      } else if (p.type === "repository") {
        bucketToClean = STORAGE_BUCKETS.repository;
        const [branchFiles, commitFiles] = await Promise.all([
          readRows(client, TABLE.files, { owner_id: p.uid, repository_id: p.repositoryId }, "storage_path"),
          readRows(client, TABLE.commitFiles, { owner_id: p.uid, repository_id: p.repositoryId }, "storage_path")
        ]);
        pathsToRemove = branchFiles.concat(commitFiles).map(row => row.storage_path);
      } else if (p.type === "branch") {
        bucketToClean = STORAGE_BUCKETS.repository;
        pathsToRemove = (await readRows(client, TABLE.files, { owner_id: p.uid, repository_id: p.repositoryId, branch_id: p.branchId }, "storage_path")).map(row => row.storage_path);
      } else if (p.type === "commit") {
        bucketToClean = STORAGE_BUCKETS.repository;
        pathsToRemove = (await readRows(client, TABLE.commitFiles, { owner_id: p.uid, repository_id: p.repositoryId, commit_id: p.commitId }, "storage_path")).map(row => row.storage_path);
      }
      ensureResult(await applyFilters(client.from(table).delete(), filters));
      if (p.type === "project") {
        await removeStoragePaths(client, STORAGE_BUCKETS.project, projectPathsToRemove);
        await removeStoragePaths(client, STORAGE_BUCKETS.repository, repositoryPathsToRemove);
      } else if (bucketToClean) {
        await removeStoragePaths(client, bucketToClean, pathsToRemove);
      }
      return true;
    }

    async function syncSnapshot(path, items) {
      const p = parsePath(path, true);
      if (p.type === "branchFolders" || p.type === "branchFiles") {
        const files = p.type === "branchFiles";
        const table = files ? TABLE.files : TABLE.folders;
        const rows = files
          ? await Promise.all((items || []).map(item => mapRepositoryFile(client, item, p.uid, p.repositoryId, p.branchId, null)))
          : (items || []).map(item => mapRepositoryFolder(item, p.uid, p.repositoryId, p.branchId, null));
        if (files) {
          await syncRows(client, table, {
            owner_id: p.uid, repository_id: p.repositoryId, branch_id: p.branchId
          }, rows, false, STORAGE_BUCKETS.repository);
        } else {
          await syncRows(client, table, {
            owner_id: p.uid, repository_id: p.repositoryId, branch_id: p.branchId
          }, rows, true);
        }
        return true;
      }
      if (p.type === "commitFolders" || p.type === "commitFiles") {
        const files = p.type === "commitFiles";
        const table = files ? TABLE.commitFiles : TABLE.commitFolders;
        const rows = files
          ? await Promise.all((items || []).map(item => mapRepositoryFile(client, item, p.uid, p.repositoryId, null, p.commitId)))
          : (items || []).map(item => mapRepositoryFolder(item, p.uid, p.repositoryId, null, p.commitId));
        await syncRows(client, table, {
          owner_id: p.uid, repository_id: p.repositoryId, commit_id: p.commitId
        }, rows, !files, files ? STORAGE_BUCKETS.repository : "");
        return true;
      }
      throw new Error("Sincronização desta coleção não suportada.");
    }

    class DocumentReference {
      constructor(path) { this.path = path; this.id = String(path[path.length - 1]); }
      collection(name) {
        const clean = asId(name);
        return new CollectionReference(this.path.concat([clean]));
      }
      async get() {
        const data = await getDocumentData(this.path);
        return docSnapshot(this.id, data);
      }
      async set(data, options) {
        let payload = clone(data || {});
        if (options && options.merge) {
          const current = await getDocumentData(this.path);
          if (current) payload = Object.assign({}, current, payload);
        }
        return setDocumentData(this.path, payload);
      }
      async delete() { return deleteDocumentData(this.path); }
    }

    class CollectionReference {
      constructor(path, orderBy, maxRows) {
        this.path = path;
        this.order = orderBy || null;
        this.maxRows = Number.isFinite(maxRows) ? maxRows : null;
      }
      doc(id) { return new DocumentReference(this.path.concat([asId(id)])); }
      orderBy(field, direction) {
        return new CollectionReference(this.path, {
          field: asText(field),
          direction: direction === "desc" ? "desc" : "asc"
        }, this.maxRows);
      }
      limit(count) {
        return new CollectionReference(this.path, this.order, Math.max(0, Number(count) || 0));
      }
      async get() {
        let items = await getCollectionData(this.path);
        items = sortAndLimit(items, this.order, this.maxRows);
        return collectionSnapshot(items);
      }
      async syncSnapshot(items) { return syncSnapshot(this.path, items); }
    }

    return {
      collection: function (name) { return new CollectionReference([asId(name)]); },
      batch: function () {
        const operations = [];
        return {
          set: function (ref, data, options) { operations.push({ type: "set", ref: ref, data: data, options: options }); },
          delete: function (ref) { operations.push({ type: "delete", ref: ref }); },
          commit: async function () {
            for (const operation of operations) {
              if (operation.type === "delete") await operation.ref.delete();
              else await operation.ref.set(operation.data, operation.options);
            }
            return true;
          }
        };
      }
    };
  }

  window.luzaSupabaseData = {
    createDataAdapter: createAdapter,
    version: "1.0.0"
  };
})();