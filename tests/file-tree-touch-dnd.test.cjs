const fs = require("node:fs");
const assert = require("node:assert/strict");

const app = fs.readFileSync("app.js", "utf8");
const css = fs.readFileSync("style.css", "utf8");

for (const event of ["touchstart", "touchmove", "touchend", "touchcancel"]) {
  assert.match(app, new RegExp('addEventListener\\("' + event + '"'),
    "O editor deve suportar o evento táctil " + event + ".");
}
assert.match(app, /setTimeout\\(\\(\\)=>startTouchFileDrag\\(state\\),420\\)/,
  "O arrastar por toque só deve começar após uma pressão prolongada.");
assert.match(app, /addEventListener\\("touchmove",[\\s\\S]*?\\{passive:false\\}\\)/,
  "O movimento táctil deve poder impedir o scroll da página quando o arrasto começa.");
assert.match(app, /document\\.elementFromPoint\\(x,y\\)/,
  "O destino do arrasto deve ser detectado pela posição do dedo.");
assert.match(app, /file-drag-ghost/);
assert.match(app, /file-root-drop/);
assert.match(app, /Mover para a raiz/);
assert.match(app, /function moveFileToFolder\\(/);
assert.match(app, /function moveFolderToFolder\\(/);
assert.match(app, /getDescendantFolderIds/);
assert.match(app, /descendants\\.has\\(parentId\\)/,
  "Uma pasta não pode ser movida para dentro de si própria ou de uma descendente.");
assert.match(app, /addEventListener\\("dragstart"/,
  "O arrastar com rato no computador deve continuar disponível.");
assert.match(app, /addEventListener\\("drop"/);
assert.match(app, /suppressFileTreeClickUntil/,
  "Soltar um item não deve abrir acidentalmente o ficheiro.");
assert.match(css, /\\.file-root-drop\\.drop-active/);
assert.match(css, /\\.file-drag-ghost/);
assert.match(css, /\\.file-tree\\.touch-dragging/);
assert.match(css, /-webkit-touch-callout:none/);

console.log("Árvore de ficheiros: pressão prolongada, arrastar por toque e rato, pasta destino, raiz e protecção contra ciclos — testes aprovados.");
