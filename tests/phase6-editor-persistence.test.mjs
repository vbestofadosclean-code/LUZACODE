import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  createEditorRecoveryDraft,
  isEditorRecoveryDraft,
  isEditorRecoveryDraftOutdated,
  persistEditorRecoveryDraft,
  selectNewestEditorRecoveryDraft,
  settleEditorSave
} from "../src/features/editor/editor-persistence.ts";

const project = {
  id: "project-1",
  name: "Projecto",
  lang: "html",
  updated: "2026-12-30T10:00:00.000Z",
  files: [{ id: "index", name: "index.html", content: "<h1>Em progresso</h1>" }],
  folders: []
};
const draft = createEditorRecoveryDraft({
  uid: "user-1",
  savedAt: Date.parse("2026-12-31T10:00:00.000Z"),
  project,
  currentProjectId: "project-1",
  activeFileId: "index",
  selectedFolderId: null,
  openFileIds: ["index", "index", "missing"],
  expandedFolderIds: ["src", "src"],
  projectName: "Projecto editado",
  language: "html"
});
assert.ok(draft);
assert.equal(isEditorRecoveryDraft(draft, "user-1"), true);
assert.equal(isEditorRecoveryDraft(draft, "other-user"), false);
assert.deepEqual(draft.openFileIds, ["index", "missing"]);
assert.deepEqual(draft.expandedFolderIds, ["src"]);
assert.notEqual(draft.project, project, "O rascunho deve ser uma cópia isolada.");
assert.notEqual(draft.project.files, project.files);
assert.equal(createEditorRecoveryDraft({ uid: "", savedAt: Date.now(), project }), null);
assert.equal(createEditorRecoveryDraft({ uid: "user-1", savedAt: 0, project }), null);
assert.equal(createEditorRecoveryDraft({ uid: "user-1", savedAt: Date.now(), project: { id: "bad" } }), null);

const olderDraft = { ...draft, savedAt: draft.savedAt - 1000 };
const newerLocalDraft = { ...draft, savedAt: draft.savedAt + 1000 };
assert.deepEqual(
  selectNewestEditorRecoveryDraft(olderDraft, newerLocalDraft, "user-1"),
  { draft: newerLocalDraft, source: "localStorage" }
);
assert.deepEqual(
  selectNewestEditorRecoveryDraft(newerLocalDraft, olderDraft, "user-1"),
  { draft: newerLocalDraft, source: "indexedDB" }
);
assert.deepEqual(
  selectNewestEditorRecoveryDraft({ ...draft, uid: "someone-else" }, olderDraft, "user-1"),
  { draft: olderDraft, source: "localStorage" }
);
assert.equal(
  selectNewestEditorRecoveryDraft(null, { ...draft, dirty: false }, "user-1").draft,
  null
);
assert.equal(isEditorRecoveryDraftOutdated(draft, { updated: "2026-12-31T10:00:00.000Z" }), true);
assert.equal(isEditorRecoveryDraftOutdated(draft, { updated: "2026-12-30T10:00:00.000Z" }), false);
assert.equal(isEditorRecoveryDraftOutdated(draft, { updated: "data-invalida" }), false);

let storedWith = "";
const indexed = await persistEditorRecoveryDraft(draft, {
  writeIndexedDb: async (serialized, savedAt) => {
    assert.equal(savedAt, draft.savedAt);
    storedWith = serialized;
  },
  writeLocalStorage: () => { throw new Error("Não deveria escrever localmente."); }
});
assert.equal(indexed, "indexedDB");
assert.equal(JSON.parse(storedWith).uid, "user-1");

let localCopy = "";
const local = await persistEditorRecoveryDraft(draft, {
  writeIndexedDb: async () => { throw new Error("IndexedDB indisponível"); },
  writeLocalStorage: (serialized) => { localCopy = serialized; }
});
assert.equal(local, "localStorage");
assert.equal(JSON.parse(localCopy).project.id, "project-1");

const failed = await persistEditorRecoveryDraft(draft, {
  writeIndexedDb: async () => { throw new Error("IndexedDB indisponível"); },
  writeLocalStorage: () => { throw new Error("localStorage indisponível"); }
});
assert.equal(failed, "failed");

let cleared = 0;
let scheduled = 0;
const cleanSettlement = await settleEditorSave({
  local: { ok: true, method: "localStorage" },
  changedDuringSave: false,
  cloudSync: Promise.resolve(true),
  clearRecoveryDraft: async () => { cleared += 1; },
  scheduleRecoveryDraft: () => { scheduled += 1; }
});
assert.deepEqual(cleanSettlement, { outcome: "saved", cloudSaved: null });
assert.equal(cleared, 1);
assert.equal(scheduled, 0);

const changedSettlement = await settleEditorSave({
  local: { ok: true, method: "IndexedDB" },
  changedDuringSave: true,
  cloudSync: Promise.resolve(true),
  clearRecoveryDraft: async () => { cleared += 1; },
  scheduleRecoveryDraft: (delay) => { assert.equal(delay, 100); scheduled += 1; }
});
assert.deepEqual(changedSettlement, { outcome: "saved-with-newer-edits", cloudSaved: null });

const cloudOnlySettlement = await settleEditorSave({
  local: { ok: false, method: null },
  changedDuringSave: false,
  cloudSync: Promise.resolve(true),
  clearRecoveryDraft: async () => { cleared += 1; },
  scheduleRecoveryDraft: () => { scheduled += 1; }
});
assert.deepEqual(cloudOnlySettlement, { outcome: "cloud-only-saved", cloudSaved: true });

const cloudChangedSettlement = await settleEditorSave({
  local: { ok: false, method: null },
  changedDuringSave: true,
  cloudSync: Promise.resolve(true),
  clearRecoveryDraft: async () => { cleared += 1; },
  scheduleRecoveryDraft: () => { scheduled += 1; }
});
assert.deepEqual(cloudChangedSettlement, { outcome: "cloud-saved-with-newer-edits", cloudSaved: true });

const failedSettlement = await settleEditorSave({
  local: { ok: false, method: null },
  changedDuringSave: false,
  cloudSync: Promise.resolve(false),
  clearRecoveryDraft: async () => { cleared += 1; },
  scheduleRecoveryDraft: () => { scheduled += 1; }
});
assert.deepEqual(failedSettlement, { outcome: "not-saved", cloudSaved: false });

const rejectedSettlement = await settleEditorSave({
  local: { ok: false, method: null },
  changedDuringSave: false,
  cloudSync: Promise.reject(new Error("rede indisponível")),
  clearRecoveryDraft: async () => { cleared += 1; },
  scheduleRecoveryDraft: () => { scheduled += 1; }
});
assert.deepEqual(rejectedSettlement, { outcome: "not-saved", cloudSaved: false });

const app = await readFile("app.js", "utf8");
const main = await readFile("src/main.tsx", "utf8");
const types = await readFile("src/types/window.d.ts", "utf8");
assert.match(main, /installEditorPersistence\(window\)/);
assert.match(app, /LuzaCodeEditorPersistence\?\.createRecoveryDraft/);
assert.match(app, /LuzaCodeEditorPersistence\?\.settleSave/);
assert.match(app, /selectNewestRecoveryDraft/);
assert.match(types, /interface LuzaCodeEditorPersistenceApi/);

process.stdout.write("Fase 6D — coordenação tipada de gravação, sincronização e recuperação: aprovado.\n");
