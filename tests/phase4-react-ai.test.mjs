import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const html = await readFile(join(root, "index.html"), "utf8");
const app = await readFile(join(root, "app.js"), "utf8");
const main = await readFile(join(root, "src/main.tsx"), "utf8");
const ai = await readFile(join(root, "src/features/ai/ai-chat-page.tsx"), "utf8");
const css = await readFile(join(root, "src/features/ai/ai-chat.css"), "utf8");
const worker = await readFile(join(root, "workers/ai-api.js"), "utf8");

for (const id of ["aiReactIsland", "projectAiReactIsland"]) {
  assert.equal((html.match(new RegExp(`id="${id}"`, "g")) ?? []).length, 1,
    `Deve existir exatamente um ponto React para ${id}.`);
}
assert.match(html, /<section id="projectAiArea" class="project-module" data-project-module="ai" hidden>/,
  "O módulo de IA deve continuar dentro da navegação do projecto.");

for (const id of [
  "aiMessages", "projectAiMessages", "aiWelcomePanel", "projectAiWelcomePanel",
  "aiComposer", "projectAiComposer", "aiPlusBtn", "projectAiPlusBtn",
  "aiSendBtn", "projectAiSendBtn", "aiAttachmentTray", "projectAiAttachmentTray",
  "aiAttachMenu", "projectAiAttachMenu", "aiMenuDrawer", "projectAiMenuDrawer",
  "aiHistoryList", "projectAiHistoryList", "aiHistorySearch", "aiAttachedProjects",
  "globalAiPhotoInput", "globalAiFileInput", "projectAiPhotoInput", "projectAiFileInput"
]) {
  assert.ok(ai.includes(`"${id}"`) || ai.includes(`'${id}'`),
    `O componente React deve preservar o identificador ${id}.`);
}

assert.match(ai, /data-ai-scope={scopeName}/);
assert.match(ai, /"data-project-ai-attach": "photo"/);
assert.match(ai, /"data-project-ai-attach": "file"/);
assert.match(ai, /data-ai-attach="project"/);
assert.match(ai, /data-ai-open-plugins/);
assert.match(ai, /data-ai-open-permissions={scope}/);
assert.match(ai, /data-ai-new-chat={scope}/);

assert.match(app, /function aiWireScope\(scope\)/);
assert.match(app, /window\.luzaAiRebind=function/);
assert.match(app, /aiWireScope\("global"\);\s*aiWireScope\("project"\);/);
assert.match(main, /mountIsland\("aiReactIsland", <AiChatExperience scope="global" \/>\)/);
assert.match(main, /mountIsland\("projectAiReactIsland", <AiChatExperience scope="project" \/>\)/);
assert.match(main, /window\.luzaAiRebind\?\.\(\)/);

for (const selector of [
  "data-ai-toggle-menu", "data-ai-close-menu", "data-ai-open-permissions",
  "data-ai-copy-code", "data-ai-apply-code", "data-ai-remove-attachment",
  "data-ai-execute-plugin", "data-ai-attach", "data-project-ai-attach"
]) assert.ok(app.includes(selector), `O motor antigo deve continuar a reconhecer ${selector}.`);

assert.match(css, /\.ai-react-v4\.ai-app-shell/);
assert.match(css, /@media \(max-width:760px\)/);
assert.match(css, /prefers-reduced-motion/);

// O Worker continua a validar identidade, permissões e propriedade dos projectos.
assert.match(worker, /verifyOwnedProjectIds/);
assert.match(worker, /verifiedSelectedIds/);
assert.match(worker, /cleanProjects\(verifiedProjects,scope,projectId,permissions,verifiedSelectedIds\)/);
assert.match(worker, /serverPermissions/);

await access(join(root, "src/shared/ui/icon.tsx"));
await access(join(root, "src/features/ai/ai-chat.css"));
const distHtml = await readFile(join(root, "dist/index.html"), "utf8");
assert.doesNotMatch(distHtml, /\/src\/main\.tsx/);
const assets = await readdir(join(root, "dist/assets"));
const js = assets.find(file => file.endsWith(".js"));
const cssFile = assets.find(file => file.endsWith(".css"));
assert.ok(js, "O bundle React deve existir.");
assert.ok(cssFile, "O CSS da IA deve estar compilado.");
const bundled = await readFile(join(root, "dist/assets", js), "utf8");
const bundledCss = await readFile(join(root, "dist/assets", cssFile), "utf8");
assert.match(bundled, /O teu assistente de desenvolvimento/);
assert.match(bundled, /CONTEXTO DO PROJECTO/);
assert.match(bundledCss, /ai-react-v4/);

process.stdout.write("Fase 4: IA global e IA do projecto em React; motor, permissões e Worker preservados.\n");
