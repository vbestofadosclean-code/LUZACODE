import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { editorHistoryApi, editorHistoryStateChanged, sameEditorProjectState } from "../src/features/editor/editor-history.ts";
import { getOpenEditorFiles, normalizeOpenFileIds, openEditorFileTab, removeEditorFileTab } from "../src/features/editor/editor-tabs.ts";
function snapshot(overrides = {}) {
  return {
    project: { id: "p1", name: "Projecto", lang: "html", favorite: false, updated: "a", created: "a", code: "",
      folders: [], files: [{ id: "index", name: "index.html", parentId: null, content: "a", binary: false, mimeType: "text/html", order: 0 }] },
    currentProjectId: "p1", activeFileId: "index", selectedFolderId: null, openFileIds: ["index"],
    expandedFolderIds: [], editorValue: "a", editorReadOnly: false, editorDirty: false, projectName: "Projecto",
    language: "html", selectionStart: 0, selectionEnd: 0, ...overrides
  };
}
const first=snapshot(), textEdit=snapshot({editorValue:"b",editorDirty:true});
assert.equal(editorHistoryStateChanged(first,first),false);
assert.equal(editorHistoryStateChanged(first,textEdit),true);
assert.equal(sameEditorProjectState(first.project,textEdit.project),true);
const projectEdit=snapshot({project:{...first.project,files:[{...first.project.files[0],content:"b"}]}});
assert.equal(sameEditorProjectState(first.project,projectEdit.project),false);
const state={undo:[],redo:[],pendingTextBefore:null,textTimer:123,lastState:null,restoring:false};
editorHistoryApi.reset(state,first);
assert.equal(state.textTimer,null,"Reiniciar o histórico também deve limpar a referência do temporizador.");
editorHistoryApi.pushUndoState(state,first,2);
assert.deepEqual(editorHistoryApi.takeUndo(state,textEdit),{handled:true,snapshot:first});
assert.deepEqual(state.redo,[textEdit]);
assert.deepEqual(editorHistoryApi.takeRedo(state,first,2),{handled:true,snapshot:textEdit});
assert.deepEqual(state.undo,[first]);
editorHistoryApi.reset(state,first);
editorHistoryApi.beginTextEdit(state,first);
editorHistoryApi.flushPendingTextHistory(state,textEdit,80);
assert.deepEqual(state.undo,[first]);
assert.equal(state.pendingTextBefore,null);
assert.deepEqual(state.lastState,textEdit);
editorHistoryApi.reset(state,first);
editorHistoryApi.pushUndoState(state,first,2);
editorHistoryApi.pushUndoState(state,textEdit,2);
editorHistoryApi.pushUndoState(state,projectEdit,2);
assert.equal(state.undo.length,2);
assert.equal(state.redo.length,0);
const files=[{id:"index",name:"index.html"},{id:"style",name:"style.css"},{id:"app",name:"app.js"}];
assert.deepEqual(normalizeOpenFileIds(["style","index","style","missing"],files,"app"),["style","index","app"]);
assert.deepEqual(openEditorFileTab(["index"],files,"style"),["index","style"]);
assert.deepEqual(openEditorFileTab(["index","style"],files,"style"),["index","style"]);
assert.deepEqual(removeEditorFileTab(["index","style"],files,"style","index"),["index"]);
assert.deepEqual(getOpenEditorFiles(files,["app","index"]),[files[0],files[2]]);
const app=await readFile("app.js","utf8"), main=await readFile("src/main.tsx","utf8"), types=await readFile("src/types/window.d.ts","utf8");
assert.match(main,/installEditorHistory\(window\)/);
assert.match(main,/installEditorTabs\(window\)/);
assert.match(app,/window\.LuzaCodeEditorHistory\?\.finishTrackedEdit/);
assert.match(app,/window\.LuzaCodeEditorHistory\?\.takeUndo/);
assert.match(app,/window\.LuzaCodeEditorHistory\?\.takeRedo/);
assert.match(app,/window\.LuzaCodeEditorTabs\?\.normalizeOpenFileIds/);
assert.match(types,/interface LuzaCodeEditorHistoryApi/);
assert.match(types,/interface LuzaCodeEditorTabs/);
process.stdout.write("Fase 6B — histórico tipado, Undo/Redo, agrupamento de texto e separadores: aprovado.\n");
