const fs = require("node:fs");
const assert = require("node:assert/strict");

const app = fs.readFileSync("app.js", "utf8");
const migration = fs.readFileSync("supabase/migrations/20261229153000_phase2_security_foundation.sql", "utf8");

for (const table of ["ai_conversations", "ai_messages", "ai_permission_settings"]) {
  assert.ok(app.includes('from("' + table + '")'),
    "A sincronização deve usar a tabela " + table + ".");
}
for (const contract of [
  "async function aiSyncCloudState",
  "function aiFlushCloudState",
  "function aiScheduleCloudSync",
  "function aiCloudMergeRemoteState",
  "onConflict:\"id\"",
  '.eq("owner_id",uid)',
  "auth.getSession()",
  "session.data.session?.user?.id",
  "async function aiCloudReadMessages",
  "contextProjectIds",
  "attachments:safeAttachments",
  'name:String(item?.name||"Anexo")',
  "await aiSyncCloudState({silent:true})",
  "globalUpdatedAt",
  "projectUpdatedAt"
]) {
  assert.ok(app.includes(contract), "Contrato de sincronização em falta: " + contract);
}
const messageMapper = app.slice(app.indexOf("function aiCloudMessageRow"), app.indexOf("function aiCloudConversationRow"));
assert.ok(messageMapper.includes("attachments:safeAttachments"));
assert.ok(!messageMapper.includes("dataUrl"), "Não persistir anexos Base64 nas mensagens.");
assert.ok(!messageMapper.includes("item.content"), "Não persistir conteúdo bruto dos anexos nas mensagens.");
for (const table of ["ai_conversations", "ai_messages", "ai_permission_settings"]) {
  assert.ok(migration.includes("create table if not exists public." + table),
    "A migração deve incluir a tabela " + table + ".");
}
assert.ok(migration.includes("auth.uid()"),
  "As tabelas da IA devem continuar protegidas por RLS com o utilizador autenticado.");

console.log("LUZACODE AI: recuperação multi-dispositivo, conversas, mensagens, permissões, IDs remotos, anexos apenas como metadados e isolamento RLS — contrato aprovado.");
