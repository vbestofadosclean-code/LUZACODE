import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const html = await readFile(join(root, "index.html"), "utf8");
const outputHtml = await readFile(join(root, "dist", "index.html"), "utf8");
const app = await readFile(join(root, "app.js"), "utf8");
const profile = await readFile(join(root, "profile.js"), "utf8");

const roots = [
  "dashboardReactIsland",
  "projectsReactIsland",
  "manualReactIsland",
  "profileReactIsland",
  "settingsHeaderReactIsland",
  "settingsNavReactIsland"
];
for (const id of roots) {
  assert.equal((html.match(new RegExp(`id="${id}"`, "g")) ?? []).length, 1,
    `Deve existir exactamente um ponto de montagem para ${id}.`);
}

const appScriptPosition = html.indexOf('<script src="app.js"></script>');
assert.ok(appScriptPosition > 0, "O script legado app.js continua presente.");
for (const id of ["settingsNav", "projectsSearch", "projectsFilter", "manualFilter"]) {
  assert.ok(html.indexOf(`id="${id}"`) < appScriptPosition,
    `${id} deve existir antes de app.js instalar os seus controladores.`);
}

for (const id of [
  "settingsPanels", "settingsPanelAccount", "settingsPanelAppearance",
  "settingsPanelEditor", "settingsPanelAI", "settingsPanelNotifications",
  "settingsPanelPrivacy", "settingsPanelIntegrations", "settingsPanelStorage",
  "settingsPanelAccessibility", "settingsPanelAbout",
  "profileEditModal", "profileEditForm", "manualContent", "projectsLegacyGrid", "projectsLegacyCount"
]) {
  assert.ok(html.includes(`id="${id}"`),
    `O elemento de compatibilidade ${id} deve permanecer.`);
  if (id === "manualContent" || id === "manualNav" || id === "manualFilter") {
    assert.ok(html.indexOf(`id="${id}"`) < appScriptPosition,
      `${id} deve existir antes de app.js executar o motor do Manual.`);
  }
}

assert.match(html, /id="settingsNavReactIsland"/, "A navegação das Definições deve ser React.");
assert.match(html, /data-setting-path=/, "Os controlos persistidos das Definições devem permanecer no HTML.");
assert.match(app, /window\.LuzaCodeReactBridge\s*=\s*\{/, "A ponte React deve existir.");
assert.match(app, /getProjects\(\)\s*\{[\s\S]*?fileCount:/, "A ponte de projectos deve expor apenas metadados.");
const bridgeStart = app.indexOf("window.LuzaCodeReactBridge = {");
const bridgeEnd = app.indexOf("\n};", bridgeStart);
assert.ok(bridgeStart >= 0 && bridgeEnd > bridgeStart, "A ponte deve ter limites verificáveis.");
const bridgeSource = app.slice(bridgeStart, bridgeEnd);
assert.doesNotMatch(bridgeSource, /\.content\b|\bfile\.content\b|files:\s*project/i,
  "A ponte visual não deve expor conteúdo nem árvores completas de ficheiros.");
assert.match(app, /luzacode:projects-updated/, "A lista React deve receber actualizações do renderer legado.");
assert.match(app, /luzacode:manual-updated/, "A navegação React do Manual deve receber actualizações.");
assert.match(app, /luzacode:settings-category-changed/, "Os separadores React devem sincronizar a categoria activa.");
assert.match(profile, /profileSavePrivacy/, "A gravação de privacidade existente deve continuar disponível.");
assert.match(profile, /profileUploadImage/, "O envio de imagens existente deve continuar disponível.");
assert.match(profile, /profileSaveFeaturedProjects/, "A selecção de projectos destacados deve continuar disponível.");

const profileComponent = await readFile(join(root, "src/features/profile/profile-page.tsx"), "utf8");
assert.match(profileComponent, /id="profileAvatarInput"/, "O input de avatar deve pertencer ao novo Perfil React.");
assert.match(profileComponent, /id="profileCoverInput"/, "O input de capa deve pertencer ao novo Perfil React.");

const sourceFiles = [
  "src/features/projects/projects-page.tsx",
  "src/features/manual/manual-page.tsx",
  "src/features/profile/profile-page.tsx",
  "src/features/settings/settings-page.tsx",
  "src/shared/ui/icon.tsx"
];
for (const file of sourceFiles) await access(join(root, file));

for (const legacyFile of [
  "app.js", "profile.js", "fase8.js", "supabase-client.js", "supabase-data.js",
  "runtime-config.js", "browser-runtime.js", "runtime-client.js",
  "runtime-lsp-client.js", "editor-codemirror.mjs", "_headers"
]) await access(join(root, "dist", legacyFile));

await access(join(root, "dist", "runtime", "README.md"));

assert.doesNotMatch(outputHtml, /\/src\/main\.tsx/, "O bundle TSX não deve ser servido sem compilação.");
assert.match(outputHtml, /assets\/.*\.js/, "A página compilada deve carregar o bundle React.");

const assetDirectory = join(root, "dist", "assets");
const assetFiles = await readdir(assetDirectory);
const jsBundle = assetFiles.find((file) => file.endsWith(".js"));
const cssBundle = assetFiles.find((file) => file.endsWith(".css"));
assert.ok(jsBundle, "O bundle JavaScript deve existir.");
assert.ok(cssBundle, "Os estilos das novas áreas React devem ser compilados.");
const bundledCode = await readFile(join(assetDirectory, jsBundle), "utf8");
assert.match(bundledCode, /Os teus projectos, num só lugar/, "A interface React de Projectos deve estar compilada.");
assert.match(bundledCode, /BIBLIOTECA DE APRENDIZAGEM/, "A interface React do Manual deve estar compilada.");
assert.match(bundledCode, /CONTROLO DE VISIBILIDADE/, "A estrutura React do Perfil deve estar compilada.");
assert.match(bundledCode, /PERSONALIZAR/, "A navegação React das Definições deve estar compilada.");

process.stdout.write("Fase 3: Projectos, Manual, Perfil e Definições integrados em React com compatibilidade legada.\n");
