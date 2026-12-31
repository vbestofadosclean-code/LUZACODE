import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  cleanProjectNodeName,
  createDefaultEditorProject,
  createEditorProjectSession,
  createEmptyEditorProject,
  ensureEditorProjectState,
  getPrimaryEditorProjectFile,
  normalizeEditorProject
} from "../src/features/editor/editor-project.ts";

let nextId = 0;
const createId = (prefix) => `${prefix}-${++nextId}`;
const options = { createId, now: "2026-12-31T12:00:00.000Z", defaultCode: "<h1>Default</h1>" };

assert.equal(cleanProjectNodeName("  pasta\\inválida?.  "), "pasta-inválida-");
assert.equal(cleanProjectNodeName("CON.txt"), "_CON.txt");
assert.equal(cleanProjectNodeName(".."), "_");
assert.equal(cleanProjectNodeName("  "), "");

const normalized = normalizeEditorProject({
  name: "Site",
  language: "javascript",
  code: "console.log('legacy')",
  projectType: "not-supported",
  runtimeTarget: "bad",
  folders: [
    { id: "src", name: "src", parentId: null },
    { id: "orphan", name: "orphan", parentId: "missing" }
  ],
  files: [
    { id: "readme", name: "README.md", parentId: "missing", code: "hello", order: 4 },
    { id: "script", name: "script.js", parentId: "src", content: "console.log(1)", binary: true }
  ]
}, options);
assert.equal(normalized.id, "project-1");
assert.equal(normalized.name, "Site");
assert.equal(normalized.lang, "javascript");
assert.equal(normalized.projectType, "legacy");
assert.equal(normalized.runtimeTarget, "browser");
assert.equal(normalized.runtimeReady, true);
assert.equal(normalized.updated, options.now);
assert.equal(normalized.created, options.now);
assert.equal(normalized.folders[1].parentId, null);
assert.equal(normalized.files[0].parentId, null);
assert.equal(normalized.files[0].content, "hello");
assert.equal(normalized.files[1].mimeType, "application/octet-stream");
assert.equal(normalized.files[1].binary, true);
assert.equal(normalized.code, "hello");
assert.equal(getPrimaryEditorProjectFile(normalized)?.id, "readme");

const explicitEmpty = normalizeEditorProject({
  id: "empty", name: "Vazio", files: [], code: "<h1>não criar ficheiro</h1>"
}, options);
assert.deepEqual(explicitEmpty.files, []);
assert.equal(explicitEmpty.code, "<h1>não criar ficheiro</h1>");

const legacyCode = normalizeEditorProject({ id: "legacy-js", lang: "javascript", code: "console.log(2)" }, options);
assert.equal(legacyCode.files.length, 1);
assert.equal(legacyCode.files[0].name, "script.js");
assert.equal(legacyCode.files[0].content, "console.log(2)");

const empty = createEmptyEditorProject(options.now);
assert.equal(empty.id, null);
assert.deepEqual(empty.files, []);
assert.equal(empty.created, empty.updated);

const starter = createDefaultEditorProject(options);
assert.equal(starter.files.length, 3);
assert.equal(starter.files[0].name, "index.html");
assert.equal(starter.files[1].name, "style.css");
assert.equal(starter.files[2].name, "scripts.js");
assert.equal(starter.code, starter.files[0].content);
assert.equal(starter.files[0].mimeType, undefined, "O modelo inicial mantém a forma antiga até ser normalizado.");

const session = createEditorProjectSession({
  id: "session-project",
  name: "Sessão",
  files: [
    { id: "style", name: "style.css", parentId: null, content: "" },
    { id: "main", name: "main.html", parentId: null, content: "<h1>x</h1>" }
  ]
}, { ...options, currentProjectId: "session-project" });
assert.equal(session.currentProjectId, "session-project");
assert.equal(session.activeFileId, "main");
assert.deepEqual(session.openFileIds, ["main"]);
assert.equal(session.dirty, false);

const requestedSession = createEditorProjectSession({
  id: "requested", files: [{ id: "a", name: "a.js", content: "" }, { id: "b", name: "b.js", content: "" }]
}, { ...options, currentProjectId: null, activeFileId: "b", dirty: true });
assert.equal(requestedSession.currentProjectId, null);
assert.equal(requestedSession.activeFileId, "b");
assert.deepEqual(requestedSession.openFileIds, ["b"]);
assert.equal(requestedSession.dirty, true);

const ensured = ensureEditorProjectState(
  { id: "ensure", files: [{ id: "first", name: "a.js", content: "" }, { id: "second", name: "b.js", content: "" }] },
  "deleted",
  ["second", "second", "stale"],
  options
);
assert.equal(ensured.activeFileId, "first");
assert.deepEqual(ensured.openFileIds, ["second", "second", "stale"]);

const app = await readFile("app.js", "utf8");
const main = await readFile("src/main.tsx", "utf8");
const types = await readFile("src/types/window.d.ts", "utf8");
assert.match(main, /installEditorProjectLifecycle\(window\)/);
assert.match(app, /LuzaCodeEditorProjectLifecycle\?\.normalizeProject/);
assert.match(app, /LuzaCodeEditorProjectLifecycle\?\.createProjectSession/);
assert.match(app, /LuzaCodeEditorProjectLifecycle\?\.ensureEditorProjectState/);
assert.match(types, /interface LuzaCodeEditorProjectLifecycle/);

process.stdout.write("Fase 6C — modelos tipados, normalização e ciclo de vida dos projectos: aprovado.\n");
