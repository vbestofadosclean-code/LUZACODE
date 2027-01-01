import { getPrimaryEditorProjectFile } from "./editor-project.ts";
import { normalizeOpenFileIds } from "./editor-tabs.ts";

export interface EditorDocumentFile {
  id: string;
  name: string;
  parentId?: string | null;
  content?: string;
  binary?: boolean;
  mimeType?: string;
  [key: string]: unknown;
}

export interface EditorDocumentProject {
  id?: string | null;
  code?: string;
  files: EditorDocumentFile[];
}

export interface EditorDocumentPresentation {
  value: string;
  readOnly: boolean;
  ariaLabel: string;
}

export interface EditorDocumentSelection {
  activeFileId: string;
  selectedFolderId: string | null;
  openFileIds: string[];
}

export interface EditorSelectionRange {
  start: number;
  end: number;
}

export function presentEditorDocument(fileValue: unknown): EditorDocumentPresentation {
  const file = fileValue !== null && typeof fileValue === "object"
    ? fileValue as EditorDocumentFile
    : null;
  if (!file) {
    return { value: "", readOnly: false, ariaLabel: "Editor de código" };
  }
  if (file.binary) {
    const name = String(file.name || "ficheiro");
    const mimeType = String(file.mimeType || "desconhecido");
    return {
      value: "[Ficheiro binário importado: " + name + "]\nTipo: " + mimeType
        + "\nEste ficheiro será mantido intacto. Use “Baixar” para o exportar.",
      readOnly: true,
      ariaLabel: "Ficheiro binário " + name + ", apenas para leitura"
    };
  }
  return {
    value: String(file.content ?? ""),
    readOnly: false,
    ariaLabel: "Editor de código"
  };
}

export function syncActiveEditorDocument(
  project: EditorDocumentProject | null | undefined,
  activeFileId: unknown,
  value: unknown
): { updated: boolean; projectCode: string } {
  if (!project || !Array.isArray(project.files)) {
    return { updated: false, projectCode: String(project?.code ?? "") };
  }
  const id = activeFileId === null || activeFileId === undefined ? "" : String(activeFileId);
  const file = project.files.find((item) => String(item.id) === id);
  if (!file || file.binary) return { updated: false, projectCode: String(project.code ?? "") };
  const content = String(value ?? "");
  const updated = String(file.content ?? "") !== content;
  file.content = content;
  const primary = getPrimaryEditorProjectFile(project);
  if (primary) project.code = String(primary.content ?? "");
  return { updated, projectCode: String(project.code ?? "") };
}

export function selectEditorDocument(
  project: EditorDocumentProject | null | undefined,
  fileId: unknown,
  openFileIds: readonly unknown[] | null | undefined
): EditorDocumentSelection | null {
  if (!project || !Array.isArray(project.files)) return null;
  const id = fileId === null || fileId === undefined ? "" : String(fileId);
  const file = project.files.find((item) => String(item.id) === id);
  if (!file) return null;
  return {
    activeFileId: String(file.id),
    selectedFolderId: file.parentId ? String(file.parentId) : null,
    openFileIds: normalizeOpenFileIds([...(openFileIds ?? []), String(file.id)], project.files, String(file.id))
  };
}

export function clampEditorSelection(
  value: unknown,
  startValue: unknown,
  endValue: unknown
): EditorSelectionRange {
  const length = String(value ?? "").length;
  const numericStart = Number(startValue);
  const numericEnd = Number(endValue);
  const start = Number.isFinite(numericStart) ? Math.max(0, Math.min(length, Math.floor(numericStart))) : 0;
  const end = Number.isFinite(numericEnd) ? Math.max(start, Math.min(length, Math.floor(numericEnd))) : start;
  return { start, end };
}

export const editorDocumentApi = {
  presentDocument: presentEditorDocument,
  syncActiveDocument: syncActiveEditorDocument,
  selectDocument: selectEditorDocument,
  clampSelection: clampEditorSelection
};

export function installEditorDocument(target: Window): void {
  target.LuzaCodeEditorDocument = editorDocumentApi;
}
