export type EditorProjectType = "website" | "webapp" | "mobile" | "game2d" | "game3d" | "legacy";
export type EditorRuntimeTarget = "browser" | "node-build" | "expo-native";

export interface EditorProjectFile {
  id: string;
  name: string;
  parentId: string | null;
  content: string;
  binary: boolean;
  mimeType: string;
  order: number;
  [key: string]: unknown;
}

export interface EditorProjectFolder {
  id: string;
  name: string;
  parentId: string | null;
  order: number;
  [key: string]: unknown;
}

export interface EditorProjectModel {
  id: string | null;
  name: string;
  description: string;
  lang: string;
  code: string;
  files: EditorProjectFile[];
  folders: EditorProjectFolder[];
  favorite: boolean;
  updated: string;
  created: string;
  projectType: EditorProjectType;
  templateId: string;
  framework: string;
  runtimeTarget: EditorRuntimeTarget;
  runtimeReady: boolean;
  templateVersion: string;
  setupCommand: string;
  packageName: string;
  [key: string]: unknown;
}

export interface EditorProjectFactoryOptions {
  createId: (prefix: string) => string;
  now: string;
  defaultCode?: string;
}

export interface EditorProjectSessionOptions {
  createId: (prefix: string) => string;
  now: string;
  defaultCode?: string;
  currentProjectId?: string | null;
  activeFileId?: string | null;
  activeFileStrategy?: "primary" | "first";
  selectedFolderId?: string | null;
  openFileIds?: readonly unknown[];
  dirty?: boolean;
}

export interface EditorProjectSession {
  project: EditorProjectModel;
  currentProjectId: string | null;
  activeFileId: string | null;
  selectedFolderId: string | null;
  openFileIds: string[];
  dirty: boolean;
}

export interface EnsureEditorProjectState {
  project: EditorProjectModel;
  activeFileId: string;
  openFileIds: string[];
}

type UnknownRecord = Record<string, unknown>;

function asRecord(value: unknown): UnknownRecord {
  return value !== null && typeof value === "object" ? value as UnknownRecord : {};
}

function asArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

export function cleanProjectNodeName(name: unknown): string {
  let value = String(name ?? "")
    .normalize("NFC")
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .replace(/[\\/:*?"<>|]/g, "-")
    .replace(/\s+/g, " ")
    .trim();
  if (value === "." || value === "..") return "_";
  value = value.replace(/[. ]+$/g, "");
  if (!value) return "";
  if (/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\..*)?$/i.test(value)) value = `_${value}`;
  return value;
}

function getFileExtension(name: unknown): string {
  const value = String(name ?? "").trim().toLowerCase().split(/[\\/]/).pop() ?? "";
  const dot = value.lastIndexOf(".");
  if (dot < 0) return "";
  if (dot === 0 && value.indexOf(".", 1) < 0) return value.slice(1);
  return value.slice(dot + 1);
}

export function getPrimaryEditorProjectFile(projectValue: unknown): EditorProjectFile | null {
  const project = asRecord(projectValue);
  const files = asArray(project.files).filter((value): value is EditorProjectFile => {
    const file = asRecord(value);
    return typeof file.id === "string" && typeof file.name === "string";
  });
  if (!Array.isArray(project.files)) return null;
  const htmlFiles = files.filter((file) => ["html", "htm"].includes(getFileExtension(file.name)) && !file.binary);
  return htmlFiles.find((file) => file.parentId === null && file.name.toLowerCase() === "index.html")
    ?? htmlFiles.find((file) => file.parentId === null)
    ?? htmlFiles.find((file) => file.name.toLowerCase() === "index.html")
    ?? htmlFiles[0]
    ?? files[0]
    ?? null;
}

export function normalizeEditorProject(
  projectValue: unknown,
  options: EditorProjectFactoryOptions
): EditorProjectModel {
  const source = asRecord(projectValue);
  const project: UnknownRecord = { ...source };
  const now = options.now;
  const createId = options.createId;

  project.id = String(source.id || createId("project"));
  project.name = String(source.name || "Meu projeto");
  project.description = String(source.description || "");
  project.lang = String(source.lang || source.language || "html");

  const projectType = String(source.projectType || "");
  const allowedProjectTypes = new Set<EditorProjectType>(["website", "webapp", "mobile", "game2d", "game3d", "legacy"]);
  project.projectType = allowedProjectTypes.has(projectType as EditorProjectType)
    ? projectType as EditorProjectType
    : "legacy";

  const runtimeTarget = String(source.runtimeTarget || "");
  const allowedRuntimeTargets = new Set<EditorRuntimeTarget>(["browser", "node-build", "expo-native"]);
  project.templateId = String(source.templateId || "legacy-html").slice(0, 80);
  project.framework = String(source.framework || "HTML + CSS + JavaScript").slice(0, 80);
  project.runtimeTarget = allowedRuntimeTargets.has(runtimeTarget as EditorRuntimeTarget)
    ? runtimeTarget as EditorRuntimeTarget
    : project.projectType === "legacy" ? "browser" : "node-build";
  project.runtimeReady = source.runtimeReady === undefined
    ? project.runtimeTarget === "browser"
    : source.runtimeReady === true;
  project.templateVersion = String(source.templateVersion || "").slice(0, 80);
  project.setupCommand = String(source.setupCommand || "").slice(0, 120);
  project.packageName = String(source.packageName || "").slice(0, 80);
  project.favorite = Boolean(source.favorite);
  project.updated = String(source.updated || now);
  project.created = String(source.created || project.updated);

  const rawFolders = asArray(source.folders);
  const rawFiles = asArray(source.files);
  const normalizedFolders = rawFolders.map((value, index): EditorProjectFolder | null => {
    const folder = asRecord(value);
    const name = cleanProjectNodeName(folder.name || `pasta-${index + 1}`);
    if (!name) return null;
    return {
      id: String(folder.id || createId("folder")),
      name,
      parentId: folder.parentId ? String(folder.parentId) : null,
      order: Number.isFinite(folder.order) ? Number(folder.order) : index
    };
  }).filter((folder): folder is EditorProjectFolder => folder !== null);
  project.folders = normalizedFolders;

  const folderIds = new Set(normalizedFolders.map((folder) => folder.id));
  normalizedFolders.forEach((folder) => {
    if (folder.parentId && !folderIds.has(folder.parentId)) folder.parentId = null;
  });

  if (rawFiles.length) {
    project.files = rawFiles.map((value, index): EditorProjectFile | null => {
      const file = asRecord(value);
      const name = cleanProjectNodeName(file.name || `arquivo-${index + 1}.txt`);
      if (!name) return null;
      return {
        id: String(file.id || createId("file")),
        name,
        parentId: file.parentId ? String(file.parentId) : null,
        content: String(file.content ?? file.code ?? ""),
        binary: Boolean(file.binary),
        mimeType: String(file.mimeType || "application/octet-stream"),
        order: Number.isFinite(file.order) ? Number(file.order) : index
      };
    }).filter((file): file is EditorProjectFile => file !== null);
  } else if (Array.isArray(source.files)) {
    // Uma lista vazia é um projecto intencionalmente vazio: não gerar ficheiros.
    project.files = [];
  } else if (String(project.code || "")) {
    // Compatibilidade com projectos antigos que apenas guardavam o campo "code".
    const filename = project.lang === "javascript" ? "script.js" : "index.html";
    project.files = [{
      id: createId("file"),
      name: filename,
      parentId: null,
      content: String(project.code || options.defaultCode || ""),
      binary: false,
      mimeType: "text/plain",
      order: 0
    }];
  } else {
    project.files = [];
  }

  const normalizedFiles = project.files as EditorProjectFile[];
  normalizedFiles.forEach((file) => {
    if (file.parentId && !folderIds.has(file.parentId)) file.parentId = null;
  });

  const primary = getPrimaryEditorProjectFile(project as Partial<EditorProjectModel>);
  project.code = primary?.content || String(project.code || "");
  return project as unknown as EditorProjectModel;
}

export function createEmptyEditorProject(now: string): EditorProjectModel {
  return {
    id: null,
    name: "Meu projeto",
    description: "",
    lang: "html",
    code: "",
    files: [],
    folders: [],
    favorite: false,
    updated: now,
    created: now,
    projectType: "legacy",
    templateId: "legacy-html",
    framework: "HTML + CSS + JavaScript",
    runtimeTarget: "browser",
    runtimeReady: true,
    templateVersion: "",
    setupCommand: "",
    packageName: ""
  };
}

export function createDefaultEditorProject(options: EditorProjectFactoryOptions): EditorProjectModel {
  const indexId = options.createId("file");
  const cssId = options.createId("file");
  const jsId = options.createId("file");
  const files: EditorProjectFile[] = [
    {
      id: indexId,
      name: "index.html",
      parentId: null,
      order: 0,
      content: `<!DOCTYPE html>\n<html lang="pt">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Meu projeto</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <h1>Olá, LUZACODE!</h1>\n  <p>Edite os arquivos do projeto e execute para ver o resultado.</p>\n  <button id="btnSaudar">Clique aqui</button>\n  <script src="scripts.js"></script>\n</body>\n</html>`,
      binary: false,
      mimeType: "text/plain"
    },
    {
      id: cssId,
      name: "style.css",
      parentId: null,
      order: 1,
      content: `body {\n  font-family: Arial, sans-serif;\n  padding: 40px;\n}\n\nh1 {\n  color: #4f46e5;\n}\n\nbutton {\n  padding: 10px 15px;\n  cursor: pointer;\n}`,
      binary: false,
      mimeType: "text/css"
    },
    {
      id: jsId,
      name: "scripts.js",
      parentId: null,
      order: 2,
      content: `const botao = document.getElementById("btnSaudar");\n\nbotao?.addEventListener("click", () => {\n  console.log("Botão clicado.");\n  alert("Você executou JavaScript!");\n});`,
      binary: false,
      mimeType: "text/javascript"
    }
  ];
  return {
    ...createEmptyEditorProject(options.now),
    code: files[0]?.content || "",
    files
  };
}

export function createEditorProjectSession(
  projectValue: unknown,
  options: EditorProjectSessionOptions
): EditorProjectSession {
  const project = normalizeEditorProject(projectValue, options);
  const requestedId = options.activeFileId === null || options.activeFileId === undefined
    ? ""
    : String(options.activeFileId);
  const requestedFile = requestedId
    ? project.files.find((file) => String(file.id) === requestedId) ?? null
    : null;
  const preferredFile = options.activeFileStrategy === "first"
    ? project.files[0] ?? null
    : getPrimaryEditorProjectFile(project) ?? project.files[0] ?? null;
  const activeFileId = requestedFile?.id ?? preferredFile?.id ?? null;
  const allowedIds = new Set(project.files.map((file) => String(file.id)));
  const open = (options.openFileIds ?? [])
    .map((value) => String(value ?? ""))
    .filter((id, index, all) => id && allowedIds.has(id) && all.indexOf(id) === index);
  if (activeFileId && !open.includes(activeFileId)) open.push(activeFileId);

  return {
    project,
    currentProjectId: options.currentProjectId !== undefined
      ? options.currentProjectId
      : project.id,
    activeFileId,
    selectedFolderId: options.selectedFolderId ?? null,
    openFileIds: open,
    dirty: options.dirty === true
  };
}

export function ensureEditorProjectState(
  projectValue: unknown,
  activeFileIdValue: unknown,
  openFileIdsValue: unknown,
  options: EditorProjectFactoryOptions
): EnsureEditorProjectState {
  const project = normalizeEditorProject(projectValue, options);
  const requestedId = activeFileIdValue === null || activeFileIdValue === undefined
    ? ""
    : String(activeFileIdValue);
  const activeExists = requestedId && project.files.some((file) => String(file.id) === requestedId);
  const activeFileId = activeExists ? requestedId : String(project.files[0]?.id || "");
  const openFileIds = Array.isArray(openFileIdsValue) && openFileIdsValue.length
    ? openFileIdsValue.map((value) => String(value))
    : activeFileId ? [activeFileId] : [];
  return { project, activeFileId, openFileIds };
}

export const editorProjectLifecycleApi = {
  cleanNodeName: cleanProjectNodeName,
  getPrimaryFile: getPrimaryEditorProjectFile,
  normalizeProject: normalizeEditorProject,
  makeDefaultProject: createDefaultEditorProject,
  makeEmptyProject: createEmptyEditorProject,
  createProjectSession: createEditorProjectSession,
  ensureEditorProjectState
};

export function installEditorProjectLifecycle(target: Window): void {
  target.LuzaCodeEditorProjectLifecycle = editorProjectLifecycleApi;
}
