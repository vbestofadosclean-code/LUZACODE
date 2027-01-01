const fs = require("node:fs");
const assert = require("node:assert/strict");

const html = fs.readFileSync("index.html", "utf8");
const app = fs.readFileSync("app.js", "utf8");
const css = fs.readFileSync("style.css", "utf8");
const editor = fs.readFileSync("editor-codemirror.mjs", "utf8");

assert.match(html, /<textarea id="codeEditor"/, "O textarea legado deve continuar presente como API de compatibilidade.");
assert.match(html, /type="module" src="editor-codemirror\.mjs"/, "O módulo CodeMirror deve carregar no editor actual.");
assert.match(html, /id="editorSearchBtn"/, "A pesquisa deve estar na barra de ferramentas já existente.");
assert.ok(html.includes("<button id=\"editorSearchBtn\" type=\"button\" title=\"Localizar e substituir texto neste ficheiro (Ctrl+F)\" aria-label=\"Localizar e substituir texto neste ficheiro\"><svg class=\"luza-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><use href=\"#luza-icon-search\"></use></svg> <span>Localizar</span></button>"), "O botão localizar/substituir deve ter ícone visível e nome acessível.");
assert.match(editor, /openSearchPanel\(view\)/, "O botão de pesquisa deve abrir o painel localizar/substituir do CodeMirror.");

for (const packageVersion of [
  "@codemirror/state@6.7.6",
  "@codemirror/view@6.44.5",
  "@codemirror/language@6.13.1",
  "@codemirror/autocomplete@6.20.4",
  "@codemirror/lint@6.9.8",
  "@codemirror/search@6.7.3",
  "@codemirror/lang-html@6.4.12",
  "@codemirror/lang-css@6.3.1",
  "@codemirror/lang-javascript@6.2.5",
  "@codemirror/lang-json@6.0.2",
  "@codemirror/lang-python@6.2.1"
]) assert.ok(editor.includes(packageVersion), "Dependência CodeMirror não fixada: " + packageVersion);

for (const token of [
  "lineNumbers()", "autocompletion(", "syntaxTree(", "lintGutter()",
  "applyLspDiagnostics", "setLspCompletionProvider", "view.dom.classList.add(\"luzacode-cm-editor\")"
]) assert.ok(editor.includes(token), "Funcionalidade do editor ausente: " + token);

assert.match(editor, /nativeValue\.set\.call\(textarea,update\.state\.doc\.toString\(\)\)/);
assert.match(editor, /textarea\.dispatchEvent\(new Event\("input"/);
assert.match(editor, /editor compatível permanece disponível/);
assert.match(editor, /Reflect\.deleteProperty\(textarea,property\)/, "O fallback deve remover sobrescritos parciais da textarea.");
assert.match(editor, /defaultKeymap/, "O editor deve manter os atalhos de edição padrão do CodeMirror.");
assert.match(app, /function moveFolderToFolder\(/);
assert.match(app, /function getDescendantFolderIds\(/);
assert.match(app, /descendants\.has\(parentId\)/, "O movimento de pastas deve impedir ciclos.");
assert.match(app, /draggable="true" title="Arraste para mover esta pasta/);
assert.match(app, /window\.LuzaCodeEditor\?\.setLanguageForFile/);
assert.match(app, /target\.closest\?\.\("#codePanel \.luzacode-cm-editor"\)/);
assert.match(css, /#codePanel\.cm-ready \.editor-wrap #codeEditor/);
assert.match(css, /\.editor-keybar/);
assert.match(css, /\.editor-diagnostics/);

console.log("Fase 1 Editor: CodeMirror, compatibilidade, diagnósticos, LSP preparado e movimento de pastas — aprovado.");
