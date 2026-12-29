const fs = require("node:fs");
const assert = require("node:assert/strict");

const app = fs.readFileSync("app.js", "utf8");
const css = fs.readFileSync("style.css", "utf8");
const worker = fs.readFileSync("workers/database-api.js", "utf8");
const migration = fs.readFileSync("workers/database-migrations/0001_project_connections.sql", "utf8");

for (const name of ["corsHeaders", "json", "bytesToB64", "b64urlToBytes", "decodeJwtPart"]) {
  assert.match(worker, new RegExp("function\\s+" + name + "\\s*\\("), "Função do Worker em falta: " + name);
}
assert.match(worker, /\/auth\/v1\/user/);
assert.match(worker, /owner_id/);
assert.match(worker, /AES-GCM/);
assert.ok(worker.includes('host.endsWith(".luzacode-preview.pages.dev")'));
assert.ok(!worker.includes('"Access-Control-Allow-Origin":"*"'));

assert.match(app, /const PROJECT_DATABASE_API_ENDPOINT=/);
assert.match(app, /const user=currentUser;/);
assert.doesNotMatch(app, /const user=firebaseAuth\?\.currentUser\|\|currentUser/);
assert.match(app, /credentials:"omit"/);
assert.match(app, /cache:"no-store"/);
assert.match(app, /fields\.replaceChildren\(\)/);
assert.match(css, /\.auth-check-grid,\.auth-check-grid-compact\{display:flex;flex-direction:column/);
assert.match(css, /\.auth-check-choice\{display:flex;align-items:center/);
assert.match(css, /\.auth-choice input:checked::before/);

for (const table of ["project_database_connections", "project_deploy_connections", "project_deployment_history"]) {
  assert.match(migration, new RegExp("CREATE TABLE IF NOT EXISTS " + table));
}
assert.match(migration, /credentials_ciphertext/);
assert.match(migration, /idx_project_database_connections_owner/);
console.log("Fase 4: segurança, sessão Supabase, D1 e estilos compactos — testes aprovados.");
