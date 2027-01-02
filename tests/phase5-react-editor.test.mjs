import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const read = (path) => readFile(join(root, path), "utf8");
const html = await read("index.html");
const app = await read("app.js");
const main = await read("src/main.tsx");
const types = await read("src/types/window.d.ts");
const editor = await read("src/features/editor/editor-page.tsx");
const editorCss = await read("src/features/editor/editor.css");
const codeMirror = await read("editor-codemirror.mjs");
const settings = await read("src/features/settings/settings-page.tsx");
const dashboard = await read("src/features/dashboard/dashboard-page.tsx");
const dashboardCss = await read("src/features/dashboard/dashboard.css");
const baseCss = await read("style.css");

for (const id of ["editorReactIsland", "editorFileTreeReactIsland", "editorFileTabsReactIsland", "editorLegacyControls"]) {
  assert.ok(html.includes('id="' + id + '"'), "Ponto do Editor em falta: " + id);
}
assert.match(html, /id="editorLegacyControls" hidden/);
for (const id of ["projectName", "language", "saveBtn", "runBtn", "buildBtn", "stopRuntimeBtn", "repoEditorCommitBtn", "lineNumbers", "fullscreenBtn", "fontMinus", "fontPlus", "formatBtn", "clearBtn"]) {
  assert.ok(html.includes('id="' + id + '"'), "Controlo legado necessário ao motor em falta: " + id);
}
for (const id of ["fileTree", "fileTreeLegacy", "fileTabs", "fileTabsLegacy", "codeEditor", "codePanel", "preview", "console", "activeFilePath", "newFileBtn", "newFolderBtn", "importFilesBtn"]) {
  assert.ok(html.includes('id="' + id + '"'), "Elemento de compatibilidade do Editor em falta: " + id);
}
assert.match(html, /id="fileTree"[^>]*>[\s\S]*id="editorFileTreeReactIsland"[\s\S]*id="fileTreeLegacy"/);
assert.match(html, /id="fileTabs"[^>]*>[\s\S]*id="editorFileTabsReactIsland"[\s\S]*id="fileTabsLegacy"/);
assert.match(html, /type="module" src="editor-codemirror\.mjs"/);

assert.match(main, /EditorHeaderToolbar/);
assert.match(main, /EditorFileTree/);
assert.match(main, /EditorFileTabs/);
assert.match(main, /mountIsland\("editorReactIsland", <EditorHeaderToolbar \/>\)/);
assert.match(main, /mountIsland\("editorFileTreeReactIsland", <EditorFileTree \/>\)/);
assert.match(main, /mountIsland\("editorFileTabsReactIsland", <EditorFileTabs \/>\)/);
for (const token of ["projectName", "language", "saveBtn", "runBtn", "buildBtn", "stopRuntimeBtn", "repoEditorCommitBtn", "lineNumbers", "fullscreenBtn", "fontMinus", "fontPlus", "formatBtn", "clearBtn"]) {
  assert.ok(editor.includes('"' + token + '"'), "A interface React deve continuar a encaminhar a acção para " + token + ".");
}
for (const selector of ["data-node-type=\"folder\"", "data-node-type=\"file\"", "data-node-action=\"rename\"", "data-node-action=\"delete\"", "data-node-action=\"duplicate\"", "data-node-action=\"import\"", "data-drop-target=\"folder\"", "data-tab-id="]) {
  assert.ok(editor.includes(selector), "A árvore React não preserva o contrato legado " + selector);
}
assert.match(editor, /luzacode:editor-state-changed/);
assert.match(editor, /window\.LuzaCodeEditorBridge\?\.getEditorState/);
assert.match(editor, /updateLegacyControl\("projectName"/);
assert.match(editor, /updateLegacyControl\("language"/);
assert.match(editor, /clickLegacyControl\("saveBtn"\)/);
assert.match(editor, /clickLegacyControl\("runBtn"\)/);
assert.match(editor, /id="editorDiagnosticsToggle"/, "A interface React deve abrir o painel de erros do Editor.");
assert.match(editor, /luzacode:editor-diagnostics-toggle/, "A área de erros deve estar ligada ao motor de diagnósticos.");
assert.match(types, /interface LuzaCodeEditorBridge/);
assert.match(types, /getEditorState\(\): LuzaEditorSnapshot/);
assert.match(app, /const tree=\$\("#fileTreeLegacy"\)\|\|\$\("#fileTree"\)/);
assert.match(app, /const tabs=\$\("#fileTabsLegacy"\)\|\|\$\("#fileTabs"\)/);
assert.match(app, /luzacode:editor-state-changed/);
assert.match(app, /window\.LuzaCodeEditorBridge\s*=\s*\{/);
assert.match(app, /window\.luzaSettingsOpenCategory=settingsOpenCategory/);
const bridge = app.match(/window\.LuzaCodeEditorBridge\s*=\s*\{([\s\S]*?)\n\};/)?.[1] ?? "";
assert.ok(bridge, "A ponte de metadados do Editor deve existir.");
assert.doesNotMatch(bridge, /content\s*:/, "A ponte React não deve expor o conteúdo dos ficheiros.");
assert.match(bridge, /expandedFolderIds:Array\.from/);
assert.match(bridge, /openFileIds:/);
assert.match(bridge, /cutFileId:/);

for (const interaction of ["dragstart", "dragover", "drop", "touchstart", "touchmove", "touchend", "contextmenu"]) {
  assert.ok(app.includes('addEventListener("' + interaction + '"'), "O Editor legado deve manter o evento " + interaction + ".");
}
assert.match(app, /fileTreeElement\.addEventListener\("drop"/);
assert.match(app, /\$\("#fileTabs"\)\.onclick=e=>/);
assert.match(codeMirror, /CodeMirror 6 integration/);
assert.match(codeMirror, /new EditorView\(/);
assert.match(codeMirror, /window\.LuzaCodeEditor=\{/);
assert.match(codeMirror, /lineNumbers\(\)/);

assert.match(settings, /window\.luzaSettingsOpenCategory\?\.\(category\.id\)/);
assert.match(settings, /settings-category active/);
assert.doesNotMatch(dashboard, /Organiza as tuas ideias/);
assert.doesNotMatch(dashboard, /Não precisas de fazer tudo sozinho/);
assert.match(dashboardCss, /\.dashboard-button-secondary\s*\{[\s\S]*min-height:\s*39px/);
assert.match(baseCss, /\.topbar\s+\.topbar-new-project\s*\{[\s\S]*min-height:\s*36px/);
assert.match(editorCss, /\.editor-react-island/);
assert.match(editorCss, /\.editor-file-tree-react-island/);

await access(join(root, "src/features/editor/editor.css"));
const distHtml = await read("dist/index.html");
assert.doesNotMatch(distHtml, /\/src\/main\.tsx/);
const assets = await readdir(join(root, "dist/assets"));
const jsFile = assets.find((file) => file.endsWith(".js"));
const cssFile = assets.find((file) => file.endsWith(".css"));
assert.ok(jsFile, "O bundle React do Editor deve existir.");
assert.ok(cssFile, "O CSS React do Editor deve estar compilado.");
const bundle = await read("dist/assets/" + jsFile);
const compiledCss = await read("dist/assets/" + cssFile);
assert.match(bundle, /Este projecto ainda não tem ficheiros/);
assert.match(bundle, /EDITOR DE PROJECTOS/);
assert.match(compiledCss, /editor-react-toolbar/);

process.stdout.write("Fase 5 — Editor React + TypeScript, CodeMirror 6 preservado, árvore de ficheiros, abas, compatibilidade, Definições e Dashboard: aprovado.\n");
