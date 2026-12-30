const fs = require("node:fs");
const assert = require("node:assert/strict");

const app = fs.readFileSync("app.js", "utf8");
const migration = fs.readFileSync("supabase/migrations/20261229153000_phase2_security_foundation.sql", "utf8");

for (const table of ["ai_conversations", "ai_messages", "ai_permission_settings"]) {
  assert.match(app, new RegExp('from\\("' + table + '"\\)'),
    "A sincronização deve usar a tabela " + table + ".");
}
assert.match(app, /async function aiSyncCloudState/);
assert.match(app, /function aiFlushCloudState/);
assert.match(app, /function aiScheduleCloudSync/);
assert.match(app, /function aiCloudMergeRemoteState/);
assert.match(app, /onConflict:"id"/);
assert.match(app, /\\.eq\\("owner_id",uid\\)/);
assert.match(app, /auth\\.getSession\\(\\)/);
assert.match(app, /session\\.data\\.session\\?\\.user\\?\\.id/);
assert.match(app, /async function aiCloudReadMessages/);
assert.match(app, /contextProjectIds/);
assert.match(app, /attachments:safeAttachments/);
assert.match(app, /name:String\\(item\\?\\.name\\|\\|"Anexo"\\)/);
const messageMapper = app.slice(app.indexOf("function aiCloudMessageRow"), app.indexOf("function aiCloudConversationRow"));
assert.match(messageMapper, /attachments:safeAttachments/);
assert.doesNotMatch(messageMapper, /dataUrl|item\.content/,
  "Os anexos não devem ser guardados em Base64 ou texto bruto no registo da mensagem.");
assert.match(app, /await aiSyncCloudState\\(\\{silent:true\\}\\)/,
  "A recuperação cloud deve ocorrer quando a sessão Supabase é carregada.");
assert.match(app, /globalUpdatedAt/);
assert.match(app, /projectUpdatedAt/);
assert.match(migration, /create table if not exists public\\.ai_conversations/);
assert.match(migration, /create table if not exists public\\.ai_messages/);
assert.match(migration, /create table if not exists public\\.ai_permission_settings/);
assert.match(migration, /auth\\.uid\\(\\)/,
  "As tabelas da IA devem continuar protegidas por RLS com o utilizador autenticado.");

console.log("LUZACODE AI: recuperação multi-dispositivo, conversas, mensagens, permissões, IDs remotos, anexos apenas como metadados e isolamento RLS — contrato aprovado.");
