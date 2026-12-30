const fs = require("node:fs");
const assert = require("node:assert/strict");

const html = fs.readFileSync("index.html", "utf8");
const app = fs.readFileSync("app.js", "utf8");
const css = fs.readFileSync("style.css", "utf8");
const migration = fs.readFileSync("supabase/migrations/20261229153000_phase2_security_foundation.sql", "utf8");

const categories = [
  ["account", "Conta", "settingsPanelAccount"],
  ["appearance", "Aparência", "settingsPanelAppearance"],
  ["editor", "Editor", "settingsPanelEditor"],
  ["ai", "Inteligência artificial", "settingsPanelAI"],
  ["notifications", "Notificações", "settingsPanelNotifications"],
  ["privacy-security", "Privacidade e segurança", "settingsPanelPrivacy"],
  ["integrations", "Integrações", "settingsPanelIntegrations"],
  ["storage", "Armazenamento e dados", "settingsPanelStorage"],
  ["accessibility", "Acessibilidade", "settingsPanelAccessibility"],
  ["about", "Sobre o LUZACODE", "settingsPanelAbout"]
];

for (const [key, label, panelId] of categories) {
  assert.ok(html.includes('data-settings-tab="' + key + '"'), "Categoria em falta: " + label);
  assert.ok(html.includes('id="' + panelId + '"'), "Painel em falta: " + label);
}

for (const id of [
  "settingsNav", "settingsSyncStatus", "settingPreferredLanguage", "settingTheme",
  "settingDensity", "landscapePreference", "settingsPasswordForm",
  "settingsSignOutOthers", "settingsEnableBrowserNotifications",
  "settingsExportDataBtn", "settingsRefreshStorageBtn", "settingsStorageQuota"
]) {
  assert.ok(html.includes('id="' + id + '"'), "Controlo em falta: " + id);
}

for (const path of [
  "account.language", "appearance.theme", "appearance.density", "appearance.preferLandscape",
  "editor.autoSave", "editor.wordWrap", "editor.lineNumbers", "editor.fontSize", "editor.tabSize",
  "ai.responseStyle", "ai.explainCode", "ai.practicalExamples",
  "notifications.inApp", "notifications.ai", "notifications.deploy", "notifications.security",
  "accessibility.reduceMotion", "accessibility.highContrast", "accessibility.largeTargets",
  "accessibility.fontScale"
]) {
  assert.ok(html.includes('data-setting-path="' + path + '"'), "Preferência sem controlo: " + path);
}

assert.match(app, /from\("user_settings"\)\.upsert/);
assert.match(app, /from\("user_settings"\)\.select/);
assert.match(app, /function settingsNormalize/);
assert.match(app, /function settingsScheduleCloudSave/);
assert.match(app, /writeAccountJSON\(SETTINGS_STORAGE_KEY/);
assert.match(app, /settingsCloudPending/);
assert.match(app, /auth\.updateUser\(\{password:password\}\)/);
assert.match(app, /auth\.signOut\(\{scope:"others"\}\)/);
assert.match(app, /Notification\.requestPermission/);
assert.match(app, /window\.luzaNotify=function/);
assert.match(app, /function settingsExportData/);
assert.match(app, /payload\.userPreferences=/);
assert.match(app, /codeEditorApi\?\.setTabSize/);
assert.match(app, /codeEditorApi\?\.setWordWrap/);
assert.match(app, /codeEditorApi\?\.setLineNumbers/);
assert.match(fs.readFileSync("editor-codemirror.mjs", "utf8"), /function setTabSize/);
assert.match(fs.readFileSync("editor-codemirror.mjs", "utf8"), /function setWordWrap/);
assert.match(fs.readFileSync("editor-codemirror.mjs", "utf8"), /indentCompartment\.of/);
assert.match(html, /Confirmação de operações críticas activa/);

assert.match(migration, /create table if not exists public\.user_settings/);
assert.match(migration, /create policy user_settings_select_own/);
assert.match(migration, /create policy user_settings_update_own/);

assert.match(css, /\.settings-layout/);
assert.match(css, /\.settings-category-nav/);
assert.match(css, /body\.settings-reduced-motion/);
assert.match(css, /body\.settings-high-contrast/);
assert.match(css, /body\.editor-hide-line-numbers/);
assert.match(css, /@media\(max-width:600px\)/);

console.log("Fase 5 — dez categorias, preferências por conta, sincronização RLS, segurança, exportação, acessibilidade e responsividade: aprovado.");
