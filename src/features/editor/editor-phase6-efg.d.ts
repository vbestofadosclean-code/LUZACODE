export {};

declare global {
  interface Window {
    LuzaCodeEditorFiles?: typeof import("./editor-files").editorFilesApi;
    LuzaCodeEditorDocument?: typeof import("./editor-document").editorDocumentApi;
    LuzaCodeEditorRuntime?: typeof import("./editor-runtime").editorRuntimeApi;
  }
}
