const fs = require("node:fs");
const assert = require("node:assert/strict");

const profile = fs.readFileSync("profile.js", "utf8");
const migration = fs.readFileSync("supabase/migrations/20261229190000_phase4_professional_profile.sql", "utf8");
const edge = fs.readFileSync("supabase/functions/luzacode-profile-media/index.ts", "utf8");

assert.match(profile, /functions\.invoke\("luzacode-profile-media"/);
assert.match(profile, /PROFILE_PRIVATE_BUCKET\)\.download\(path\)/);
assert.match(profile, /profileBlobToBase64/);
assert.doesNotMatch(profile, /storage\.from\(PROFILE_PUBLIC_BUCKET\)\.(upload|remove)\(/,
  "O navegador não deve escrever directamente no bucket público.");

assert.match(migration, /values \('profile-media','profile-media',true,5242880/);
assert.doesNotMatch(migration, /create policy .*storage\.objects/is);
assert.doesNotMatch(migration, /alter table storage\.objects/i);

assert.match(edge, /authClient\.auth\.getUser\(token\)/);
assert.match(edge, /validatePath\(String\(body\.path\s*\|\|\s*""\),\s*userId\)/);
assert.match(edge, /storage\.upload\(path,\s*bytes/);
assert.match(edge, /storage\.remove\(\[path\]\)/);
assert.match(edge, /MAX_BYTES\s*=\s*5\s*\*\s*1024\s*\*\s*1024/);
assert.match(edge, /Access-Control-Allow-Origin/);

console.log("Fase 4 Storage público: escrita administrativa validada e bucket privado original preservado.");
