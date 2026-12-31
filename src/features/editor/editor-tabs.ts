export interface EditorTabFile { id: string | number; }
function normalizeId(value: unknown): string {
  return value === null || value === undefined ? "" : String(value);
}
export function normalizeOpenFileIds(
  openFileIds: readonly unknown[] | null | undefined,
  files: readonly EditorTabFile[],
  activeFileId: unknown = null
): string[] {
  const available = new Set(files.map((file) => normalizeId(file.id)).filter(Boolean));
  const seen = new Set<string>(), result: string[] = [];
  for (const value of openFileIds ?? []) {
    const id = normalizeId(value);
    if (!id || !available.has(id) || seen.has(id)) continue;
    seen.add(id); result.push(id);
  }
  const activeId = normalizeId(activeFileId);
  if (activeId && available.has(activeId) && !seen.has(activeId)) result.push(activeId);
  return result;
}
export function openEditorFileTab(
  openFileIds: readonly unknown[] | null | undefined,
  files: readonly EditorTabFile[],
  fileId: unknown
): string[] {
  return normalizeOpenFileIds([...(openFileIds ?? []), fileId], files, fileId);
}
export function removeEditorFileTab(
  openFileIds: readonly unknown[] | null | undefined,
  files: readonly EditorTabFile[],
  fileId: unknown,
  activeFileId: unknown = null
): string[] {
  const removedId = normalizeId(fileId);
  return normalizeOpenFileIds((openFileIds ?? []).filter((value) => normalizeId(value) !== removedId), files, activeFileId);
}
export function getOpenEditorFiles<T extends EditorTabFile>(
  files: readonly T[],
  openFileIds: readonly unknown[] | null | undefined
): T[] {
  const open = new Set(normalizeOpenFileIds(openFileIds, files));
  return files.filter((file) => open.has(normalizeId(file.id)));
}
export const editorTabsApi = { normalizeOpenFileIds, openEditorFileTab, removeEditorFileTab, getOpenEditorFiles };
export function installEditorTabs(target: Window): void {
  target.LuzaCodeEditorTabs = editorTabsApi;
}
