import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile("src/features/editor/editor-domain.ts", "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: {
    module: 99, // ModuleKind.ESNext
    target: 9 // ScriptTarget.ES2022,
    strict: true
  },
  reportDiagnostics: true
});
const errors = (compiled.diagnostics ?? []).filter(
  (diagnostic) => diagnostic.category === 1 // DiagnosticCategory.Error
);
assert.equal(errors.length, 0, "O domínio do Editor deve transpilar sem erros.");

const moduleUrl = "data:text/javascript;base64," + Buffer.from(compiled.outputText).toString("base64");
const domain = await import(moduleUrl);

const folders = [
  { id: "src", name: "src", parentId: null },
  { id: "components", name: "components", parentId: "src" },
  { id: "ui", name: "ui", parentId: "components" },
  { id: "public", name: "public", parentId: null }
];
const files = [
  { id: "index", name: "index.html", parentId: null },
  { id: "button", name: "Button.tsx", parentId: "components" }
];

assert.deepEqual(
  domain.getDescendantFolderIds(folders, "src").sort(),
  ["components", "src", "ui"]
);
assert.deepEqual(domain.getDescendantFolderIds(folders, "missing"), ["missing"]);

assert.deepEqual(domain.validateFileMove(files, folders, "index", "src"), { ok: true });
assert.deepEqual(domain.validateFileMove(files, folders, "index", null), {
  ok: false,
  reason: "same-parent"
});
assert.deepEqual(domain.validateFileMove(files, folders, "index", "missing"), {
  ok: false,
  reason: "missing-destination"
});
assert.deepEqual(domain.validateFileMove(files, folders, "missing", "src"), {
  ok: false,
  reason: "missing-source"
});

assert.deepEqual(domain.validateFolderMove(folders, "src", "public"), { ok: true });
assert.deepEqual(domain.validateFolderMove(folders, "src", "src"), {
  ok: false,
  reason: "self"
});
assert.deepEqual(domain.validateFolderMove(folders, "src", "components"), {
  ok: false,
  reason: "descendant"
});
assert.deepEqual(domain.validateFolderMove(folders, "components", "src"), {
  ok: false,
  reason: "same-parent"
});
assert.deepEqual(domain.validateFolderMove(folders, "src", "missing"), {
  ok: false,
  reason: "missing-destination"
});

const cyclicFolders = [
  { id: "a", name: "A", parentId: "c" },
  { id: "b", name: "B", parentId: "a" },
  { id: "c", name: "C", parentId: "b" }
];
assert.equal(domain.getDescendantFolderIds(cyclicFolders, "a").length, 3);

assert.equal(domain.isNameTaken(files, folders, "SRC", null, "file"), true);
assert.equal(domain.isNameTaken(files, folders, "index.html", null, "folder"), true);
assert.equal(domain.isNameTaken(files, folders, "index.html", null, "file", "index"), false);
assert.equal(domain.isNameTaken(files, folders, "button.tsx", "components", "file"), true);

const app = await readFile("app.js", "utf8");
const main = await readFile("src/main.tsx", "utf8");
const types = await readFile("src/types/window.d.ts", "utf8");
assert.match(main, /installEditorDomain\(window\)/);
assert.match(app, /LuzaCodeEditorDomain\?\.validateFileMove/);
assert.match(app, /LuzaCodeEditorDomain\?\.validateFolderMove/);
assert.match(app, /LuzaCodeEditorDomain\?\.getDescendantFolderIds/);
assert.match(app, /LuzaCodeEditorDomain\?\.isNameTaken/);
assert.match(types, /interface LuzaCodeEditorDomain/);

process.stdout.write(
  "Fase 6A — domínio tipado da árvore do Editor, validação de movimentos, prevenção de ciclos e colisões de nomes: aprovado.\n"
);
