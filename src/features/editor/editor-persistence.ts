export interface EditorRecoveryDraft {
  uid: string;
  savedAt: number;
  project: Record<string, unknown> & { files: unknown[] };
  currentProjectId: string | null;
  activeFileId: string | null;
  selectedFolderId: string | null;
  openFileIds: string[];
  expandedFolderIds: string[];
  projectName: string;
  language: string;
  dirty: true;
}

export interface CreateEditorRecoveryDraftInput {
  uid: unknown;
  savedAt: unknown;
  project: unknown;
  currentProjectId?: unknown;
  activeFileId?: unknown;
  selectedFolderId?: unknown;
  openFileIds?: unknown;
  expandedFolderIds?: unknown;
  projectName?: unknown;
  language?: unknown;
}

export interface EditorRecoveryDraftStorageAdapters {
  writeIndexedDb(serialized: string, savedAt: number): Promise<unknown>;
  writeLocalStorage(serialized: string): void;
}

export type EditorRecoveryDraftPersistence = "indexedDB" | "localStorage" | "failed";
export type EditorSaveOutcome =
  | "saved"
  | "saved-with-newer-edits"
  | "cloud-only-saved"
  | "cloud-saved-with-newer-edits"
  | "not-saved";

export interface EditorSaveSettlementInput {
  local: { ok: boolean; method?: string | null };
  changedDuringSave: boolean;
  cloudSync: Promise<boolean>;
  clearRecoveryDraft(): Promise<unknown>;
  scheduleRecoveryDraft(delay: number): void;
}

export interface EditorSaveSettlement {
  outcome: EditorSaveOutcome;
  cloudSaved: boolean | null;
}

type UnknownRecord = Record<string, unknown>;

function asRecord(value: unknown): UnknownRecord | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? value as UnknownRecord
    : null;
}

function nullableId(value: unknown): string | null {
  if (value === null || value === undefined || value === "") return null;
  return String(value);
}

function stringList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const result: string[] = [];
  const seen = new Set<string>();
  for (const item of value) {
    const id = String(item ?? "");
    if (!id || seen.has(id)) continue;
    seen.add(id);
    result.push(id);
  }
  return result;
}

function cloneProject(value: unknown): (Record<string, unknown> & { files: unknown[] }) | null {
  const source = asRecord(value);
  if (!source || !Array.isArray(source.files)) return null;
  try {
    const cloned = JSON.parse(JSON.stringify(source)) as UnknownRecord;
    if (!Array.isArray(cloned.files)) return null;
    return cloned as Record<string, unknown> & { files: unknown[] };
  } catch {
    return null;
  }
}

export function createEditorRecoveryDraft(
  input: CreateEditorRecoveryDraftInput
): EditorRecoveryDraft | null {
  const uid = String(input.uid ?? "").trim();
  const savedAt = Number(input.savedAt);
  const project = cloneProject(input.project);
  if (!uid || !Number.isFinite(savedAt) || savedAt <= 0 || !project) return null;

  return {
    uid,
    savedAt,
    project,
    currentProjectId: nullableId(input.currentProjectId),
    activeFileId: nullableId(input.activeFileId),
    selectedFolderId: nullableId(input.selectedFolderId),
    openFileIds: stringList(input.openFileIds),
    expandedFolderIds: stringList(input.expandedFolderIds),
    projectName: String(input.projectName ?? project.name ?? "Meu projeto"),
    language: String(input.language ?? project.lang ?? "html"),
    dirty: true
  };
}

export function isEditorRecoveryDraft(
  value: unknown,
  expectedUid?: string
): value is EditorRecoveryDraft {
  const draft = asRecord(value);
  if (!draft) return false;
  const project = asRecord(draft.project);
  if (
    typeof draft.uid !== "string" ||
    !draft.uid ||
    (expectedUid !== undefined && draft.uid !== expectedUid) ||
    typeof draft.savedAt !== "number" ||
    !Number.isFinite(draft.savedAt) ||
    draft.savedAt <= 0 ||
    draft.dirty !== true ||
    !project ||
    !Array.isArray(project.files) ||
    typeof draft.projectName !== "string" ||
    typeof draft.language !== "string"
  ) return false;

  for (const key of ["currentProjectId", "activeFileId", "selectedFolderId"] as const) {
    const item = draft[key];
    if (item !== null && typeof item !== "string") return false;
  }
  return Array.isArray(draft.openFileIds)
    && draft.openFileIds.every((item) => typeof item === "string")
    && Array.isArray(draft.expandedFolderIds)
    && draft.expandedFolderIds.every((item) => typeof item === "string");
}

export function serializeEditorRecoveryDraft(value: unknown): string | null {
  if (!isEditorRecoveryDraft(value)) return null;
  try {
    return JSON.stringify(value);
  } catch {
    return null;
  }
}

export function selectNewestEditorRecoveryDraft(
  indexedDbValue: unknown,
  localStorageValue: unknown,
  uid: string
): { draft: EditorRecoveryDraft | null; source: "indexedDB" | "localStorage" | null } {
  const indexedDb = isEditorRecoveryDraft(indexedDbValue, uid) ? indexedDbValue : null;
  const localStorage = isEditorRecoveryDraft(localStorageValue, uid) ? localStorageValue : null;
  if (!indexedDb && !localStorage) return { draft: null, source: null };
  if (localStorage && (!indexedDb || localStorage.savedAt > indexedDb.savedAt)) {
    return { draft: localStorage, source: "localStorage" };
  }
  return { draft: indexedDb, source: "indexedDB" };
}

function timestampMillis(value: unknown): number {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value > 0 && value < 100000000000 ? value * 1000 : value;
  }
  if (typeof value === "string" && value.trim()) {
    const numeric = Number(value);
    if (Number.isFinite(numeric) && numeric > 0) {
      return numeric < 100000000000 ? numeric * 1000 : numeric;
    }
    const parsed = Date.parse(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  const record = asRecord(value);
  if (record) {
    const seconds = Number(record.seconds ?? record._seconds);
    if (Number.isFinite(seconds) && seconds > 0) return seconds * 1000;
    const millis = Number(record.milliseconds ?? record._milliseconds);
    if (Number.isFinite(millis) && millis > 0) return millis;
  }
  return 0;
}

export function isEditorRecoveryDraftOutdated(
  draftValue: unknown,
  savedProjectValue: unknown
): boolean {
  if (!isEditorRecoveryDraft(draftValue)) return false;
  const savedProject = asRecord(savedProjectValue);
  if (!savedProject) return false;
  const savedAt = timestampMillis(savedProject.updated ?? savedProject.updated_at);
  return savedAt > 0 && savedAt >= draftValue.savedAt;
}

export async function persistEditorRecoveryDraft(
  draftValue: unknown,
  adapters: EditorRecoveryDraftStorageAdapters
): Promise<EditorRecoveryDraftPersistence> {
  if (!isEditorRecoveryDraft(draftValue)) return "failed";
  const serialized = serializeEditorRecoveryDraft(draftValue);
  if (!serialized) return "failed";

  try {
    await adapters.writeIndexedDb(serialized, draftValue.savedAt);
    return "indexedDB";
  } catch {
    try {
      adapters.writeLocalStorage(serialized);
      return "localStorage";
    } catch {
      return "failed";
    }
  }
}

export async function settleEditorSave(
  input: EditorSaveSettlementInput
): Promise<EditorSaveSettlement> {
  let outcome: EditorSaveOutcome;
  let cloudSaved: boolean | null = null;

  if (input.local.ok) {
    outcome = input.changedDuringSave ? "saved-with-newer-edits" : "saved";
  } else {
    try {
      cloudSaved = await input.cloudSync;
    } catch {
      cloudSaved = false;
    }
    if (cloudSaved) {
      outcome = input.changedDuringSave
        ? "cloud-saved-with-newer-edits"
        : "cloud-only-saved";
    } else {
      outcome = "not-saved";
    }
  }

  if (outcome === "saved" || outcome === "cloud-only-saved") {
    try {
      await input.clearRecoveryDraft();
    } catch {
      // A failed cleanup must not invalidate a copy that has already been saved.
    }
  } else {
    input.scheduleRecoveryDraft(100);
  }

  return { outcome, cloudSaved };
}

export const editorPersistenceApi = {
  createRecoveryDraft: createEditorRecoveryDraft,
  isRecoveryDraft: isEditorRecoveryDraft,
  serializeRecoveryDraft: serializeEditorRecoveryDraft,
  selectNewestRecoveryDraft: selectNewestEditorRecoveryDraft,
  isRecoveryDraftOutdated: isEditorRecoveryDraftOutdated,
  persistRecoveryDraft: persistEditorRecoveryDraft,
  settleSave: settleEditorSave
};

export function installEditorPersistence(target: Window): void {
  target.LuzaCodeEditorPersistence = editorPersistenceApi;
}
