export type EditorNodeKind = "file" | "folder";

export type EditorMoveFailure =
  | "missing-source"
  | "missing-destination"
  | "same-parent"
  | "self"
  | "descendant";

export interface EditorDomainNode {
  id: string | number;
  name?: string | null;
  parentId?: string | number | null;
}

export type EditorMoveValidation =
  | { ok: true }
  | { ok: false; reason: EditorMoveFailure };

function normalizeId(value: unknown): string {
  return value === null || value === undefined ? "" : String(value).trim();
}

function normalizeParentId(value: unknown): string | null {
  const id = normalizeId(value);
  return id || null;
}

function normalizeName(value: unknown): string {
  return String(value ?? "").normalize("NFC").toLocaleLowerCase("pt");
}

/**
 * Returns the folder and all descendants. A visited set prevents corrupt
 * hierarchies or pre-existing cycles from causing an infinite traversal.
 */
export function getDescendantFolderIds(
  folders: readonly EditorDomainNode[],
  folderId: string | number
): string[] {
  const rootId = normalizeId(folderId);
  if (!rootId) return [];

  const childrenByParent = new Map<string, string[]>();
  for (const folder of folders) {
    const id = normalizeId(folder.id);
    const parentId = normalizeParentId(folder.parentId);
    if (!id || !parentId) continue;
    const children = childrenByParent.get(parentId) ?? [];
    children.push(id);
    childrenByParent.set(parentId, children);
  }

  const visited = new Set<string>([rootId]);
  const queue = [rootId];

  for (let index = 0; index < queue.length; index += 1) {
    const parentId = queue[index];
    if (!parentId) continue;
    for (const childId of childrenByParent.get(parentId) ?? []) {
      if (visited.has(childId)) continue;
      visited.add(childId);
      queue.push(childId);
    }
  }

  return [...visited];
}

/** Validates a file move without mutating project data. */
export function validateFileMove(
  files: readonly EditorDomainNode[],
  folders: readonly EditorDomainNode[],
  fileId: string | number,
  destinationFolderId: string | number | null | undefined
): EditorMoveValidation {
  const sourceId = normalizeId(fileId);
  const file = files.find((item) => normalizeId(item.id) === sourceId);
  if (!file) return { ok: false, reason: "missing-source" };

  const parentId = normalizeParentId(destinationFolderId);
  if (parentId && !folders.some((folder) => normalizeId(folder.id) === parentId)) {
    return { ok: false, reason: "missing-destination" };
  }
  if (normalizeParentId(file.parentId) === parentId) {
    return { ok: false, reason: "same-parent" };
  }

  return { ok: true };
}

/** Validates a folder move, including self/descendant cycle prevention. */
export function validateFolderMove(
  folders: readonly EditorDomainNode[],
  folderId: string | number,
  destinationFolderId: string | number | null | undefined
): EditorMoveValidation {
  const sourceId = normalizeId(folderId);
  const folder = folders.find((item) => normalizeId(item.id) === sourceId);
  if (!folder) return { ok: false, reason: "missing-source" };

  const parentId = normalizeParentId(destinationFolderId);
  if (parentId && !folders.some((item) => normalizeId(item.id) === parentId)) {
    return { ok: false, reason: "missing-destination" };
  }
  if (parentId === sourceId) return { ok: false, reason: "self" };
  if (parentId && getDescendantFolderIds(folders, sourceId).includes(parentId)) {
    return { ok: false, reason: "descendant" };
  }
  if (normalizeParentId(folder.parentId) === parentId) {
    return { ok: false, reason: "same-parent" };
  }

  return { ok: true };
}

/** Checks names across files and folders using the existing LUZACODE rules. */
export function isNameTaken(
  files: readonly EditorDomainNode[],
  folders: readonly EditorDomainNode[],
  name: string,
  parentId: string | number | null | undefined,
  kind: EditorNodeKind,
  ignoreId: string | number | null = null
): boolean {
  const wanted = normalizeName(name);
  const normalizedParent = normalizeParentId(parentId);

  const candidates: Array<{ node: EditorDomainNode; kind: EditorNodeKind }> = [
    ...folders.map((node) => ({ node, kind: "folder" as const })),
    ...files.map((node) => ({ node, kind: "file" as const }))
  ];

  return candidates.some(({ node, kind: candidateKind }) => {
    const id = normalizeId(node.id);
    const isIgnoredNode =
      ignoreId !== null &&
      candidateKind === kind &&
      id === normalizeId(ignoreId);

    return (
      !isIgnoredNode &&
      normalizeName(node.name) === wanted &&
      normalizeParentId(node.parentId) === normalizedParent
    );
  });
}

export const editorDomain = {
  getDescendantFolderIds,
  validateFileMove,
  validateFolderMove,
  isNameTaken
};

export function installEditorDomain(target: Window): void {
  target.LuzaCodeEditorDomain = editorDomain;
}
