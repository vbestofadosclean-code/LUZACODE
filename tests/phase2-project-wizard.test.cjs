"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "style.css"), "utf8");
const workflow = fs.readFileSync(path.join(root, ".github/workflows/phase2-security.yml"), "utf8");

function contains(source, text, label) {
  assert.ok(source.includes(text), "Falta: " + label);
}
for (const id of ["website","webapp","mobile","game2d","game3d","static-site","astro-site","sveltekit-site","react-vite","vue-vite","nextjs-app","expo-mobile","phaser-game","playcanvas-game"]) {
  contains(app, id, "tipo/modelo " + id);
}
for (const selector of ['id="projectWizardModal"','id="projectWizardContent"','id="projectWizardBack"','id="projectWizardNext"','id="projectWizardCreate"','id="projectWizardCancel"']) {
  contains(html, selector, "estrutura " + selector);
}
for (const feature of ["createProjectFromWizard","createWizardFiles","projectWizardSlug","runtimeReady","runtimeTarget","templateVersion","projectType","templateId","projectWizardStepStatus","aria-pressed"]) {
  contains(app, feature, "lógica " + feature);
}
contains(app, "if(editorProject?.runtimeReady===false)", "protecção do preview sem runtime");
contains(app, "@sveltejs/adapter-auto", "adaptador SvelteKit preparado para build");
contains(app, "runtime gratuito do navegador", "aviso transparente de runtime limitado");
contains(app, "folderByPath = new Map()", "criação da árvore de pastas dos modelos");
contains(app, "entryFileId", "ficheiro de entrada seleccionado pelo caminho completo");
contains(app, "parentId", "estrutura hierárquica de ficheiros");
contains(app, 'p.runtimeReady=p.runtimeReady===undefined?p.runtimeTarget==="browser":p.runtimeReady===true;', "normalização compatível com projectos legados");
contains(app, "projectType:project.projectType", "persistência cloud de metadados");
contains(app, "projectType:x.projectType", "recuperação cloud de metadados");
contains(css, ".project-wizard-modal[hidden]", "estado hidden do modal");
contains(css, "@media(max-width:560px)", "layout móvel");
contains(css, ".pw-type-card:focus-visible", "foco acessível");
contains(workflow, "node tests/phase2-project-wizard.test.cjs", "teste incluído no CI");
assert.equal((app.match(/function newProject\(/g)||[]).length,1,"newProject deve ter uma única declaração");
assert.equal((html.match(/id="projectWizardModal"/g)||[]).length,1,"modal não pode estar duplicado");
console.log("Fase 2: assistente, 5 tipos, 9 modelos e compatibilidade verificados.");
