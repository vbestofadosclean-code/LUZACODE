import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const html = await readFile(join(root, "index.html"), "utf8");
const app = await readFile(join(root, "app.js"), "utf8");
const main = await readFile(join(root, "src/main.tsx"), "utf8");
const ai = await readFile(join(root, "src/features/ai/ai-chat-page.tsx"), "utf8");
const manual = await readFile(join(root, "src/features/manual/manual-page.tsx"), "utf8");
const css = await readFile(join(root, "src/features/ai/ai-chat.css"), "utf8");
const worker = await readFile(join(root, "workers/ai-api.js"), "utf8");

for (const id of ["aiReactIsland", "projectAiReactIsland", "learningAiReactIsland"]) {
  assert.equal((html.match(new RegExp(`id="${id}"`, "g")) ?? []).length, 1,
    `Deve existir exatamente um ponto React para ${id}.`);
}
assert.match(html, /<section id="learning-ai" class="page learning-ai-page" aria-label="Professor IA de Aprendizagem">/);
assert.match(html, /id="learningAiBackToManual"/);
assert.match(html, /<section id="projectAiArea" class="project-module" data-project-module="ai" hidden>/,
  "O módulo de IA deve continuar dentro da navegação do projecto.");

// A lista principal de projectos foi substituída por uma ilha React na Fase 3.
// O primeiro renderizador legado é chamado durante o arranque, antes de o
// adaptador React posterior ser instalado; por isso não pode exigir #projectsGrid.
assert.match(html, /id="projectsReactIsland"/);
assert.doesNotMatch(html, /id="projectsGrid"/);
const originalProjectsRenderer = app.match(/function renderProjects\(\)\s*\{([\s\S]*?)\n\}/)?.[1] ?? "";
assert.ok(originalProjectsRenderer, "O renderizador legado inicial de projectos deve continuar disponível.");
assert.match(originalProjectsRenderer, /if\(projectsGrid\)projectsGrid\.innerHTML=html/);
assert.match(originalProjectsRenderer, /if\(editGrid\)editGrid\.innerHTML=html/);
assert.match(originalProjectsRenderer, /if\(favoritesGrid\)favoritesGrid\.innerHTML=/);
assert.match(originalProjectsRenderer, /luzacode:projects-updated/);
const initialProjectsRender = app.indexOf("resetEditor(!starterProjectAlreadyCreated&&projects.length===0); renderProjects();");
const reactProjectsRenderer = app.indexOf("renderProjects=function(){");
assert.ok(initialProjectsRender > 0 && reactProjectsRenderer > initialProjectsRender,
  "O render inicial ocorre antes do adaptador React e tem de ser seguro sem #projectsGrid.");

// Uma excepção posterior ao login não deve voltar a apresentar o formulário como
// se a palavra-passe estivesse errada quando a sessão Supabase já é válida.
assert.match(app, /function handleSupabaseSessionPreparationError\(error,session\)/);
assert.match(app, /if\(sessionUid&&currentUser\?\.uid===sessionUid\)/);
assert.match(app, /document\.body\.classList\.remove\("auth-required","public-profile-route"\)/);
assert.match(app, /handleSupabaseSessionPreparationError\(error,session\)/);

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

assert.match(app, /window\.addEventListener\("luzacode:learning-ai-open",\(\)=>\{\s*showPage\("learning-ai"\);\s*aiOpenScope\("learning"\);\s*\}\)/);
assert.doesNotMatch(app, /document\.addEventListener\("luzacode:learning-ai-open"/);
assert.match(app, /learningAiBackToManual.*showPage\("manual"\)/);
assert.match(app, /function aiWireScope\(scope\)/);
assert.match(app, /window\.luzaAiRebind=function/);
assert.match(app, /aiWireScope\("global"\);\s*aiWireScope\("project"\);/);
assert.match(main, /mountIsland\("aiReactIsland", <AiChatExperience scope="global" \/>\)/);
assert.match(main, /mountIsland\("projectAiReactIsland", <AiChatExperience scope="project" \/>\)/);
assert.match(main, /mountIsland\("learningAiReactIsland", <AiChatExperience scope="learning" \/>\)/);
assert.match(main, /window\.luzaAiRebind\?\.\(\)/);

for (const selector of [
  "data-ai-toggle-menu", "data-ai-close-menu", "data-ai-open-permissions",
  "data-ai-copy-code", "data-ai-apply-code", "data-ai-remove-attachment",
  "data-ai-execute-plugin", "data-ai-attach", "data-project-ai-attach"
]) assert.ok(app.includes(selector), `O motor antigo deve continuar a reconhecer ${selector}.`);

assert.match(css, /\.ai-react-v4\.ai-app-shell/);
assert.match(ai, /ai-react-v5/);
assert.match(ai, /ai-react-v6/);
assert.match(ai, /ai-react-v7/);
assert.match(ai, /rows={1}/);
assert.doesNotMatch(ai, /Enter para enviar/);
assert.match(ai, /aria-label=\{project \? "Anexos deste projecto" : "Anexos e projectos opcionais"\}/);
assert.doesNotMatch(manual, /AiChatExperience|learning-ai-embedded|Perguntar ao Professor IA|Pedir explicação ao Professor IA|Planear este projecto com o Professor IA|Ajuda do Professor IA/);
assert.match(manual, /Explorar/);
assert.match(manual, /O meu progresso/);
assert.match(manual, /Professor IA/);
assert.equal((manual.match(/openLearningAI\(/g) ?? []).length, 1, "O Manual deve ter uma única entrada visual para o Professor IA.");
assert.match(ai, /ai-header-new-chat/);
assert.match(ai, /data-ai-new-chat={scope}/);
assert.match(ai, /ai-v5-prompt-grid/);
assert.match(ai, /Planear um projecto/);
assert.match(ai, /Compreender o código/);
assert.match(css, /\.ai-react-v5\.ai-app-shell/);
assert.match(css, /\.ai-react-v6\.ai-app-shell/);
assert.match(css, /\.ai-react-v6 \.ai-header-new-chat/);
assert.match(css, /\.ai-react-v7\.ai-app-shell/);
assert.match(css, /\.ai-react-v7 \.ai-menu-drawer\s*\{[^}]*position:\s*fixed/s);
assert.match(css, /\.ai-react-v7 \.ai-menu-backdrop\s*\{[^}]*position:\s*fixed/s);
assert.match(css, /#learning-ai\.page\.active/);
assert.match(css, /\.ai-react-v7 \.ai-composer-card\s*\{[^}]*grid-template-columns/s);
assert.match(css, /@media \(max-height: ?650px\)/);
assert.match(css, /\.ai-react-v5 \.ai-message-row:not\(\.is-user\) \.ai-message-bubble/);
assert.match(css, /@media \(max-width: ?350px\)/);
assert.match(css, /@media \(max-width:760px\)/);
assert.match(css, /prefers-reduced-motion/);

// O Worker continua a validar identidade, permissões e propriedade dos projectos.
assert.match(worker, /verifyOwnedProjectIds/);
assert.match(worker, /verifiedSelectedIds/);
assert.match(worker, /cleanProjects\(verifiedProjects,scope,projectId,permissions,verifiedSelectedIds\)/);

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
assert.match(bundled, /O TEU ASSISTENTE DE DESENVOLVIMENTO/);
assert.match(bundled, /CONTEXTO DO PROJECTO/);
assert.match(bundledCss, /ai-react-v4/);
assert.match(bundledCss, /ai-react-v5/);
assert.match(bundledCss, /ai-react-v6/);
assert.match(bundled, /Compreender o código/);

process.stdout.write("Fase 4: IA global e IA do projecto em React; motor, permissões e Worker preservados.\n");
