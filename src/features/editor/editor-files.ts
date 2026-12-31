import { cleanProjectNodeName } from "./editor-project.ts";

export interface EditorFileSystemFile {
  id: string;
  name: string;
  parentId: string | null;
  content: string;
  binary?: boolean;
  mimeType?: string;
  order: number;
  [key: string]: unknown;
}

export interface EditorFileSystemFolder {
  id: string;
  name: string;
  parentId: string | null;
  order: number;
  [key: string]: unknown;
}

export interface EditorFileSystemState {
  files: readonly EditorFileSystemFile[];
  folders: readonly EditorFileSystemFolder[];
}

export type EditorFileSystemFailure =
  | "missing-source"
  | "missing-destination"
  | "same-parent"
  | "self"
  | "descendant"
  | "invalid-name"
  | "name-taken";

export type EditorFileSystemResult<T> =
  | {
      ok: true;
      item: T;
      files: EditorFileSystemFile[];
      folders: EditorFileSystemFolder[];
      renamed: boolean;
    }
  | { ok: false; reason: EditorFileSystemFailure };

function idOf(value: unknown): string {
  return value === null || value === undefined ? "" : String(value);
}

function parentOf(value: unknown): string | null {
  const id = idOf(value);
  return id || null;
}

function sameName(left: unknown, right: unknown): boolean {
  return String(left ?? "").normalize("NFC").toLocaleLowerCase("pt")
    === String(right ?? "").normalize("NFC").toLocaleLowerCase("pt");
}

function nodeNameTaken(
  state: EditorFileSystemState,
  name: string,
  parentId: string | null,
  kind: "file" | "folder",
  ignoreId: string | null = null
): boolean {
  const matches = (node: { id: string; name: string; parentId: string | null }, candidateKind: "file" | "folder") =>
    !(candidateKind === kind && ignoreId !== null && idOf(node.id) === ignoreId)
    && sameName(node.name, name)
    && parentOf(node.parentId) === parentId;

  return state.folders.some((node) => matches(node, "folder"))
    || state.files.some((node) => matches(node, "file"));
}

function splitName(name: string): { base: string; extension: string } {
  const dot = name.lastIndexOf(".");
  return dot > 0 ? { base: name.slice(0, dot), extension: name.slice(dot) } : { base: name, extension: "" };
}

function uniqueName(
  state: EditorFileSystemState,
  requestedName: string,
  parentId: string | null,
  kind: "file" | "folder",
  strategy: "copy" | "import",
  ignoreId: string | null = null
): string {
  const clean = cleanProjectNodeName(requestedName) || (kind === "file" ? "ficheiro-importado.txt" : "nova-pasta");
  if (!nodeNameTaken(state, clean, parentId, kind, ignoreId)) return clean;

  const { base, extension } = splitName(clean);
  let index = strategy === "copy" ? 1 : 2;
  let candidate = strategy === "copy"
    ? base + " copy" + extension
    : base + " (" + index + ")" + extension;
  while (nodeNameTaken(state, candidate, parentId, kind, ignoreId)) {
    index += 1;
    candidate = strategy === "copy"
      ? base + " copy " + index + extension
      : base + " (" + index + ")" + extension;
  }
  return candidate;
}

export function isEditorFileSystemNameTaken(
  files: readonly EditorFileSystemFile[],
  folders: readonly EditorFileSystemFolder[],
  name: string,
  parentId: string | null,
  kind: "file" | "folder",
  ignoreId: string | null = null
): boolean {
  return nodeNameTaken({ files, folders }, name, parentId, kind, ignoreId);
}

export function createEditorFileNode(input: EditorFileSystemState & {
  id: string;
  name: string;
  parentId?: string | null;
  content?: string;
  order: number;
  binary?: boolean;
  mimeType?: string;
}): EditorFileSystemResult<EditorFileSystemFile> {
  const name = cleanProjectNodeName(input.name);
  const parentId = parentOf(input.parentId);
  if (!name) return { ok: false, reason: "invalid-name" };
  if (parentId && !input.folders.some((folder) => idOf(folder.id) === parentId)) {
    return { ok: false, reason: "missing-destination" };
  }
  const state = { files: input.files, folders: input.folders };
  if (nodeNameTaken(state, name, parentId, "file")) return { ok: false, reason: "name-taken" };
  const item: EditorFileSystemFile = {
    id: idOf(input.id), name, parentId, content: String(input.content ?? ""), order: input.order
  };
  if (input.binary !== undefined) item.binary = input.binary;
  if (input.mimeType !== undefined) item.mimeType = input.mimeType;
  return { ok: true, item, files: [...input.files, item], folders: [...input.folders], renamed: false };
}

export function createEditorFolderNode(input: EditorFileSystemState & {
  id: string;
  name: string;
  parentId?: string | null;
  order: number;
}): EditorFileSystemResult<EditorFileSystemFolder> {
  const name = cleanProjectNodeName(input.name);
  const parentId = parentOf(input.parentId);
  if (!name) return { ok: false, reason: "invalid-name" };
  if (parentId && !input.folders.some((folder) => idOf(folder.id) === parentId)) {
    return { ok: false, reason: "missing-destination" };
  }
  if (nodeNameTaken({ files: input.files, folders: input.folders }, name, parentId, "folder")) {
    return { ok: false, reason: "name-taken" };
  }
  const item: EditorFileSystemFolder = { id: idOf(input.id), name, parentId, order: input.order };
  return { ok: true, item, files: [...input.files], folders: [...input.folders, item], renamed: false };
}

export function renameEditorFileSystemNode(input: EditorFileSystemState & {
  id: string;
  kind: "file" | "folder";
  name: string;
}): EditorFileSystemResult<EditorFileSystemFile | EditorFileSystemFolder> {
  const collection = input.kind === "folder" ? input.folders : input.files;
  const source = collection.find((node) => idOf(node.id) === idOf(input.id));
  if (!source) return { ok: false, reason: "missing-source" };
  const name = cleanProjectNodeName(input.name);
  if (!name) return { ok: false, reason: "invalid-name" };
  const state = { files: input.files, folders: input.folders };
  if (nodeNameTaken(state, name, parentOf(source.parentId), input.kind, idOf(source.id))) {
    return { ok: false, reason: "name-taken" };
  }
  const item = { ...source, name } as EditorFileSystemFile | EditorFileSystemFolder;
  const files = input.kind === "file"
    ? input.files.map((node) => idOf(node.id) === idOf(input.id) ? item as EditorFileSystemFile : node)
    : [...input.files];
  const folders = input.kind === "folder"
    ? input.folders.map((node) => idOf(node.id) === idOf(input.id) ? item as EditorFileSystemFolder : node)
    : [...input.folders];
  return { ok: true, item, files, folders, renamed: false };
}

export function duplicateEditorFileNode(input: EditorFileSystemState & {
  sourceId: string;
  newId: string;
  order: number;
}): EditorFileSystemResult<EditorFileSystemFile> {
  const source = input.files.find((file) => idOf(file.id) === idOf(input.sourceId));
  if (!source) return { ok: false, reason: "missing-source" };
  const name = uniqueName(
    { files: input.files, folders: input.folders }, source.name, parentOf(source.parentId), "file", "copy"
  );
  const item: EditorFileSystemFile = {
    ...source, id: idOf(input.newId), name, parentId: parentOf(source.parentId), order: input.order
  };
  return { ok: true, item, files: [...input.files, item], folders: [...input.folders], renamed: name !== source.name };
}

export function removeEditorFileNode(input: EditorFileSystemState & {
  fileId: string;
}): { ok: true; files: EditorFileSystemFile[]; folders: EditorFileSystemFolder[] } | { ok: false; reason: "missing-source" } {
  if (!input.files.some((file) => idOf(file.id) === idOf(input.fileId))) {
    return { ok: false, reason: "missing-source" };
  }
  return {
    ok: true,
    files: input.files.filter((file) => idOf(file.id) !== idOf(input.fileId)),
    folders: [...input.folders]
  };
}

export function removeEditorFolderTree(input: EditorFileSystemState & {
  folderId: string;
}): {
  ok: true;
  files: EditorFileSystemFile[];
  folders: EditorFileSystemFolder[];
  removedFileIds: string[];
  removedFolderIds: string[];
} | { ok: false; reason: "missing-source" } {
  if (!input.folders.some((folder) => idOf(folder.id) === idOf(input.folderId))) {
    return { ok: false, reason: "missing-source" };
  }
  const removed = new Set<string>([idOf(input.folderId)]);
  const queue = [idOf(input.folderId)];
  for (let index = 0; index < queue.length; index += 1) {
    const parentId = queue[index];
    for (const folder of input.folders) {
      const id = idOf(folder.id);
      if (parentOf(folder.parentId) === parentId && !removed.has(id)) {
        removed.add(id);
        queue.push(id);
      }
    }
  }
  const removedFileIds = input.files
    .filter((file) => file.parentId !== null && removed.has(idOf(file.parentId)))
    .map((file) => idOf(file.id));
  return {
    ok: true,
    files: input.files.filter((file) => file.parentId === null || !removed.has(idOf(file.parentId))),
    folders: input.folders.filter((folder) => !removed.has(idOf(folder.id))),
    removedFileIds,
    removedFolderIds: [...removed]
  };
}

export function moveEditorFileNode(input: EditorFileSystemState & {
  fileId: string;
  destinationFolderId?: string | null;
}): EditorFileSystemResult<EditorFileSystemFile> {
  const source = input.files.find((file) => idOf(file.id) === idOf(input.fileId));
  if (!source) return { ok: false, reason: "missing-source" };
  const parentId = parentOf(input.destinationFolderId);
  if (parentId && !input.folders.some((folder) => idOf(folder.id) === parentId)) {
    return { ok: false, reason: "missing-destination" };
  }
  if (parentOf(source.parentId) === parentId) return { ok: false, reason: "same-parent" };
  const state = { files: input.files, folders: input.folders };
  const name = uniqueName(state, source.name, parentId, "file", "import", idOf(source.id));
  const item = { ...source, name, parentId };
  return {
    ok: true,
    item,
    files: input.files.map((file) => idOf(file.id) === idOf(source.id) ? item : file),
    folders: [...input.folders],
    renamed: name !== source.name
  };
}

export function moveEditorFolderNode(input: EditorFileSystemState & {
  folderId: string;
  destinationFolderId?: string | null;
}): EditorFileSystemResult<EditorFileSystemFolder> {
  const source = input.folders.find((folder) => idOf(folder.id) === idOf(input.folderId));
  if (!source) return { ok: false, reason: "missing-source" };
  const parentId = parentOf(input.destinationFolderId);
  if (parentId && !input.folders.some((folder) => idOf(folder.id) === parentId)) {
    return { ok: false, reason: "missing-destination" };
  }
  if (parentId === idOf(source.id)) return { ok: false, reason: "self" };
  const descendants = new Set<string>([idOf(source.id)]);
  const queue = [idOf(source.id)];
  for (let index = 0; index < queue.length; index += 1) {
    const current = queue[index];
    for (const folder of input.folders) {
      const id = idOf(folder.id);
      if (parentOf(folder.parentId) === current && !descendants.has(id)) {
        descendants.add(id);
        queue.push(id);
      }
    }
  }
  if (parentId && descendants.has(parentId)) return { ok: false, reason: "descendant" };
  if (parentOf(source.parentId) === parentId) return { ok: false, reason: "same-parent" };
  const state = { files: input.files, folders: input.folders };
  const name = uniqueName(state, source.name, parentId, "folder", "copy", idOf(source.id));
  const item = { ...source, name, parentId };
  return {
    ok: true,
    item,
    files: [...input.files],
    folders: input.folders.map((folder) => idOf(folder.id) === idOf(source.id) ? item : folder),
    renamed: name !== source.name
  };
}

export function copyEditorFileNode(input: EditorFileSystemState & {
  fileId: string;
  newId: string;
  destinationFolderId?: string | null;
  order: number;
}): EditorFileSystemResult<EditorFileSystemFile> {
  const source = input.files.find((file) => idOf(file.id) === idOf(input.fileId));
  if (!source) return { ok: false, reason: "missing-source" };
  const parentId = parentOf(input.destinationFolderId);
  if (parentId && !input.folders.some((folder) => idOf(folder.id) === parentId)) {
    return { ok: false, reason: "missing-destination" };
  }
  const name = uniqueName({ files: input.files, folders: input.folders }, source.name, parentId, "file", "copy");
  const item = { ...source, id: idOf(input.newId), name, parentId, order: input.order };
  return {
    ok: true, item, files: [...input.files, item], folders: [...input.folders], renamed: name !== source.name
  };
}

export function getEditorFileSystemPath(
  state: EditorFileSystemState,
  node: { id: string; name: string; parentId?: string | null } | null | undefined
): string {
  if (!node) return "";
  const names = [String(node.name || "")];
  let parentId = parentOf(node.parentId);
  const seen = new Set<string>();
  while (parentId && !seen.has(parentId)) {
    seen.add(parentId);
    const folder = state.folders.find((item) => idOf(item.id) === parentId);
    if (!folder) break;
    names.unshift(folder.name);
    parentId = parentOf(folder.parentId);
  }
  return names.join("/");
}

export const editorFilesApi = {
  isNameTaken: isEditorFileSystemNameTaken,
  createFile: createEditorFileNode,
  createFolder: createEditorFolderNode,
  renameNode: renameEditorFileSystemNode,
  duplicateFile: duplicateEditorFileNode,
  removeFile: removeEditorFileNode,
  removeFolderTree: removeEditorFolderTree,
  moveFile: moveEditorFileNode,
  moveFolder: moveEditorFolderNode,
  copyFile: copyEditorFileNode,
  getNodePath: getEditorFileSystemPath
};

export function installEditorFiles(target: Window): void {
  target.LuzaCodeEditorFiles = editorFilesApi;
}
