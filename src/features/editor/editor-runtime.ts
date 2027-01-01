export interface EditorRuntimeProject {
  runtimeTarget?: unknown;
  runtimeReady?: unknown;
  framework?: unknown;
  lang?: unknown;
  files?: readonly EditorRuntimeFile[];
}

export interface EditorRuntimeFile {
  id: string;
  name: string;
  binary?: boolean;
  mimeType?: string;
  content?: string;
  parentId?: string | null;
}

export type EditorPreviewPlanKind =
  | "browser-runtime"
  | "browser-runtime-unavailable"
  | "runtime-unconfigured"
  | "empty-project"
  | "binary-file"
  | "service-worker"
  | "unsupported-source"
  | "text-file"
  | "svg-file"
  | "html-project"
  | "javascript-file"
  | "css-file";

export interface EditorPreviewPlan {
  kind: EditorPreviewPlanKind;
  file: EditorRuntimeFile | null;
}

export interface ResolveEditorPreviewPlanInput {
  project: EditorRuntimeProject;
  activeFile: EditorRuntimeFile | null;
  primaryHtmlFile: EditorRuntimeFile | null;
  browserRuntimeSupported: boolean;
  activeLanguage: string;
  projectLanguage: string;
  markdownFile: boolean;
  plainTextFile: boolean;
}

export type EditorRuntimeServiceGate =
  | { status: "ready" }
  | { status: "authentication-required" }
  | { status: "not-configured" }
  | { status: "save-required" };

export interface EditorRuntimeServiceGateInput {
  action: "start" | "build" | "stop";
  localOnly: boolean;
  authenticated: boolean;
  configured: boolean;
  hasSavedProject: boolean;
}

function extensionOf(name: unknown): string {
  const base = String(name ?? "").trim().toLowerCase().split(/[\\/]/).pop() ?? "";
  const dot = base.lastIndexOf(".");
  if (dot < 0) return "";
  if (dot === 0 && base.indexOf(".", 1) < 0) return base.slice(1);
  return base.slice(dot + 1);
}

export function resolveEditorPreviewPlan(input: ResolveEditorPreviewPlanInput): EditorPreviewPlan {
  const project = input.project;
  const target = String(project.runtimeTarget ?? "");
  if (target === "node-build" || target === "expo-native") {
    return {
      kind: input.browserRuntimeSupported ? "browser-runtime" : "browser-runtime-unavailable",
      file: input.activeFile
    };
  }
  if (project.runtimeReady === false) return { kind: "runtime-unconfigured", file: input.activeFile };
  if (!Array.isArray(project.files) || project.files.length === 0) {
    return { kind: "empty-project", file: null };
  }

  const file = input.activeFile;
  const extension = extensionOf(file?.name);
  if (file?.binary) return { kind: "binary-file", file };
  if (/^(?:service-worker|serviceworker|sw)\.js$/i.test(file?.name ?? "")) {
    return { kind: "service-worker", file };
  }
  if (["cjs", "jsx", "ts", "tsx"].includes(extension)) return { kind: "unsupported-source", file };
  if (input.markdownFile || input.plainTextFile) return { kind: "text-file", file };
  if (extension === "svg") return { kind: "svg-file", file };

  const activeIsHtml = ["html", "htm"].includes(extension);
  const primaryIsHtml = !!input.primaryHtmlFile
    && !input.primaryHtmlFile.binary
    && ["html", "htm"].includes(extensionOf(input.primaryHtmlFile.name));
  const htmlFile = activeIsHtml ? file : primaryIsHtml ? input.primaryHtmlFile : null;
  if (htmlFile) return { kind: "html-project", file: htmlFile };
  if (input.activeLanguage === "javascript" || input.projectLanguage === "javascript") {
    return { kind: "javascript-file", file };
  }
  if (input.activeLanguage === "css") return { kind: "css-file", file };
  return { kind: "text-file", file };
}

export function resolveEditorRuntimeServiceGate(
  input: EditorRuntimeServiceGateInput
): EditorRuntimeServiceGate {
  if (input.localOnly || !input.authenticated) return { status: "authentication-required" };
  if (!input.configured) return { status: "not-configured" };
  if (!input.hasSavedProject) return { status: "save-required" };
  return { status: "ready" };
}

export const editorRuntimeApi = {
  resolvePreviewPlan: resolveEditorPreviewPlan,
  resolveServiceGate: resolveEditorRuntimeServiceGate
};

export function installEditorRuntime(target: Window): void {
  target.LuzaCodeEditorRuntime = editorRuntimeApi;
}
