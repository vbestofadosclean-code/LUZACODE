export interface EditorHistoryRuntimeState {
  undo: unknown[];
  redo: unknown[];
  pendingTextBefore: unknown | null;
  textTimer: ReturnType<typeof setTimeout> | null;
  lastState: unknown | null;
  restoring: boolean;
}
export interface EditorHistoryChangeSummary {
  stateChanged: boolean;
  projectChanged: boolean;
  metadataChanged: boolean;
}
export interface EditorHistoryOperationResult {
  handled: true;
  snapshot: unknown | null;
}
type RecordValue = Record<string, unknown>;
function asRecord(value: unknown): RecordValue | null {
  return value !== null && typeof value === "object" ? value as RecordValue : null;
}
function sameRecordList(leftValue: unknown, rightValue: unknown, keys: readonly string[]): boolean {
  const left = Array.isArray(leftValue) ? leftValue as RecordValue[] : [];
  const right = Array.isArray(rightValue) ? rightValue as RecordValue[] : [];
  if (left.length !== right.length) return false;
  for (let i = 0; i < left.length; i += 1) {
    for (const key of keys) if (left[i]?.[key] !== right[i]?.[key]) return false;
  }
  return true;
}
export function sameEditorProjectState(leftValue: unknown, rightValue: unknown): boolean {
  if (leftValue === rightValue) return true;
  const left = asRecord(leftValue), right = asRecord(rightValue);
  if (!left || !right) return false;
  for (const key of ["id", "name", "lang", "favorite", "updated", "created", "code"]) {
    if (left[key] !== right[key]) return false;
  }
  return sameRecordList(left.folders, right.folders, ["id", "name", "parentId", "order"])
    && sameRecordList(left.files, right.files, ["id", "name", "parentId", "content", "binary", "mimeType", "order"]);
}
function sameSequence(leftValue: unknown, rightValue: unknown): boolean {
  const left = Array.isArray(leftValue) ? leftValue : [];
  const right = Array.isArray(rightValue) ? rightValue : [];
  return left.length === right.length && left.every((value, index) => String(value) === String(right[index]));
}
export function editorHistoryStateChanged(beforeValue: unknown, afterValue: unknown): boolean {
  const before = asRecord(beforeValue), after = asRecord(afterValue);
  if (!before || !after) return true;
  return !sameEditorProjectState(before.project, after.project)
    || before.currentProjectId !== after.currentProjectId
    || before.activeFileId !== after.activeFileId
    || before.selectedFolderId !== after.selectedFolderId
    || before.editorValue !== after.editorValue
    || before.editorReadOnly !== after.editorReadOnly
    || before.editorDirty !== after.editorDirty
    || before.projectName !== after.projectName
    || before.language !== after.language
    || !sameSequence(before.openFileIds, after.openFileIds)
    || !sameSequence(before.expandedFolderIds, after.expandedFolderIds);
}
function pushUndo(state: EditorHistoryRuntimeState, snapshot: unknown, limit: number): void {
  if (snapshot === null || snapshot === undefined) return;
  state.undo.push(snapshot);
  if (state.undo.length > limit) state.undo.shift();
  state.redo.length = 0;
}
export const editorHistoryApi = {
  sameProjectState: sameEditorProjectState,
  historyStateChanged: editorHistoryStateChanged,
  pushUndoState(state: EditorHistoryRuntimeState, snapshot: unknown, limit = 80): true {
    pushUndo(state, snapshot, Math.max(1, Math.floor(limit)));
    return true;
  },
  flushPendingTextHistory(state: EditorHistoryRuntimeState, after: unknown, limit = 80): true {
    if (state.pendingTextBefore !== null && state.pendingTextBefore !== undefined) {
      const before = state.pendingTextBefore;
      if (editorHistoryStateChanged(before, after)) pushUndo(state, before, Math.max(1, Math.floor(limit)));
      state.pendingTextBefore = null;
    }
    if (!state.restoring) state.lastState = after;
    return true;
  },
  reset(state: EditorHistoryRuntimeState, snapshot: unknown): true {
    state.undo.length = 0; state.redo.length = 0;
    state.pendingTextBefore = null; state.textTimer = null;
    state.lastState = snapshot; state.restoring = false;
    return true;
  },
  beginTextEdit(state: EditorHistoryRuntimeState, snapshot: unknown): true {
    if (state.pendingTextBefore === null || state.pendingTextBefore === undefined) state.pendingTextBefore = snapshot;
    return true;
  },
  finishTrackedEdit(state: EditorHistoryRuntimeState, beforeValue: unknown, afterValue: unknown, limit = 80): EditorHistoryChangeSummary {
    const stateChanged = editorHistoryStateChanged(beforeValue, afterValue);
    if (stateChanged) pushUndo(state, beforeValue, Math.max(1, Math.floor(limit)));
    const before = asRecord(beforeValue), after = asRecord(afterValue);
    const projectChanged = Boolean(before && after && before.project && after.project
      && !sameEditorProjectState(before.project, after.project));
    const metadataChanged = Boolean(before && after
      && (before.projectName !== after.projectName || before.language !== after.language));
    state.lastState = afterValue;
    return { stateChanged, projectChanged, metadataChanged };
  },
  takeUndo(state: EditorHistoryRuntimeState, current: unknown): EditorHistoryOperationResult {
    const snapshot = state.undo.pop();
    if (snapshot === undefined) return { handled: true, snapshot: null };
    state.redo.push(current);
    return { handled: true, snapshot };
  },
  takeRedo(state: EditorHistoryRuntimeState, current: unknown, limit = 80): EditorHistoryOperationResult {
    const snapshot = state.redo.pop();
    if (snapshot === undefined) return { handled: true, snapshot: null };
    state.undo.push(current);
    if (state.undo.length > Math.max(1, Math.floor(limit))) state.undo.shift();
    return { handled: true, snapshot };
  }
};
export function installEditorHistory(target: Window): void {
  target.LuzaCodeEditorHistory = editorHistoryApi;
}
