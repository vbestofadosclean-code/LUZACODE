export {};

declare global {
  type LuzaEnvironment = "preview" | "production";

  interface LuzaReactProjectSummary {
    id: string;
    name: string;
    description: string;
    framework: string;
    projectType: string;
    language: string;
    fileCount: number;
    folderCount: number;
    favorite: boolean;
    created: string;
    updated: string;
  }

  interface LuzaReactManualGroup {
    id: string;
    name: string;
    intro: string;
    count: number;
  }

  interface LuzaCodeReactBridge {
    getProjects(): LuzaReactProjectSummary[];
    getManualGroups(): LuzaReactManualGroup[];
    getManualState(): { language: string; shortcutsActive: boolean };
    openProject(id: string): Promise<boolean> | boolean;
    downloadProject(id: string): void;
    toggleFavorite(id: string): void;
    deleteProject(id: string): Promise<void> | void;
    createProject(): void;
    selectManualLanguage(id: string): void;
    selectShortcutManual(): void;
  }

  interface LuzaEditorFileSummary {
    id: string;
    name: string;
    parentId: string | null;
    binary: boolean;
  }

  interface LuzaEditorFolderSummary {
    id: string;
    name: string;
    parentId: string | null;
  }

  interface LuzaEditorSnapshot {
    projectName: string;
    language: string;
    editorDirty: boolean;
    currentProjectId: string | null;
    activeFileId: string | null;
    selectedFolderId: string | null;
    activeFilePath: string;
    files: LuzaEditorFileSummary[];
    folders: LuzaEditorFolderSummary[];
    openFileIds: string[];
    expandedFolderIds: string[];
    cutFileId: string | null;
    runtimeBuildVisible: boolean;
    runtimeStopVisible: boolean;
    repositoryCommitVisible: boolean;
    repositoryMode: boolean;
    saveLabel: string;
    lineNumbers: boolean;
  }

  interface LuzaCodeEditorBridge {
    getEditorState(): LuzaEditorSnapshot;
  }

  type LuzaEditorMoveFailure =
    | "missing-source"
    | "missing-destination"
    | "same-parent"
    | "self"
    | "descendant";

  interface LuzaEditorDomainNode {
    id: string | number;
    name?: string | null;
    parentId?: string | number | null;
  }

  interface LuzaEditorMoveValidation {
    ok: boolean;
    reason?: LuzaEditorMoveFailure;
  }

  interface LuzaCodeEditorDomain {
    getDescendantFolderIds(folders: LuzaEditorDomainNode[], folderId: string | number): string[];
    validateFileMove(
      files: LuzaEditorDomainNode[],
      folders: LuzaEditorDomainNode[],
      fileId: string | number,
      destinationFolderId: string | number | null | undefined
    ): LuzaEditorMoveValidation;
    validateFolderMove(
      folders: LuzaEditorDomainNode[],
      folderId: string | number,
      destinationFolderId: string | number | null | undefined
    ): LuzaEditorMoveValidation;
    isNameTaken(
      files: LuzaEditorDomainNode[],
      folders: LuzaEditorDomainNode[],
      name: string,
      parentId: string | number | null | undefined,
      kind: "file" | "folder",
      ignoreId?: string | number | null
    ): boolean;
  }

  interface LuzaCodeEditorHistoryRuntimeState {
    undo: unknown[];
    redo: unknown[];
    pendingTextBefore: unknown | null;
    textTimer: ReturnType<typeof setTimeout> | null;
    lastState: unknown | null;
    restoring: boolean;
  }
  interface LuzaCodeEditorHistoryApi {
    sameProjectState(left: unknown, right: unknown): boolean;
    historyStateChanged(before: unknown, after: unknown): boolean;
    pushUndoState(state: LuzaCodeEditorHistoryRuntimeState, snapshot: unknown, limit?: number): true;
    flushPendingTextHistory(state: LuzaCodeEditorHistoryRuntimeState, after: unknown, limit?: number): true;
    reset(state: LuzaCodeEditorHistoryRuntimeState, snapshot: unknown): true;
    beginTextEdit(state: LuzaCodeEditorHistoryRuntimeState, snapshot: unknown): true;
    finishTrackedEdit(state: LuzaCodeEditorHistoryRuntimeState, before: unknown, after: unknown, limit?: number): {
      stateChanged: boolean; projectChanged: boolean; metadataChanged: boolean;
    };
    takeUndo(state: LuzaCodeEditorHistoryRuntimeState, current: unknown): { handled: true; snapshot: unknown | null };
    takeRedo(state: LuzaCodeEditorHistoryRuntimeState, current: unknown, limit?: number): { handled: true; snapshot: unknown | null };
  }
  interface LuzaCodeEditorTabs {
    normalizeOpenFileIds(openFileIds: readonly unknown[] | null | undefined, files: readonly { id: string | number }[], activeFileId?: unknown): string[];
    openEditorFileTab(openFileIds: readonly unknown[] | null | undefined, files: readonly { id: string | number }[], fileId: unknown): string[];
    removeEditorFileTab(openFileIds: readonly unknown[] | null | undefined, files: readonly { id: string | number }[], fileId: unknown, activeFileId?: unknown): string[];
    getOpenEditorFiles<T extends { id: string | number }>(files: readonly T[], openFileIds: readonly unknown[] | null | undefined): T[];
  }

  interface Window {
    LuzaCodeReactBridge?: LuzaCodeReactBridge;
    LuzaCodeEditorBridge?: LuzaCodeEditorBridge;
    LuzaCodeEditorDomain?: LuzaCodeEditorDomain;
    LuzaCodeEditorHistory?: LuzaCodeEditorHistoryApi;
    LuzaCodeEditorTabs?: LuzaCodeEditorTabs;
    luzaSettingsOpenCategory?: (name: string) => void;
    updateAccountUI?: () => void;
    renderProjects?: () => void;
    renderManual?: () => void;
    renderProfessionalProfile?: () => void;
    luzaAiRebind?: () => void;
    luzaPreviewMode?: boolean;
    luzaEnvironment?: LuzaEnvironment;
    luzaSupabase?: unknown | null;
    luzaSupabaseError?: string;
  }
}
