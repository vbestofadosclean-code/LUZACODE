const fs = require("node:fs");
const assert = require("node:assert/strict");

const source = fs.readFileSync("workers/ai-api.js", "utf8");
assert.match(source, /function corsHeaders\(request\)\{/,
  "O Worker precisa de uma função corsHeaders definida.");
assert.match(source, /function json\(value,status=200,headers=\{\}\)\{/,
  "O Worker precisa do helper JSON usado pelos endpoints.");

const cors = source.slice(source.indexOf("function corsHeaders(request){"), source.indexOf("function json(value,status=200,headers={}){"));
assert.match(cors, /parsed\.protocol==="https:"/);
assert.match(cors, /!parsed\.port/);
assert.match(cors, /host==="luzacode-preview\.pages\.dev"/);
assert.match(cors, /host\.endsWith\("\.luzacode-preview\.pages\.dev"\)/);
assert.match(cors, /Access-Control-Allow-Methods/);
assert.match(cors, /POST, OPTIONS/);
assert.match(cors, /Authorization, Content-Type/);
assert.match(cors, /Access-Control-Max-Age/);

const handler = source.slice(source.indexOf("export default"));
assert.match(handler, /const cors=corsHeaders\(request\)/);
assert.match(handler, /request\.method==="OPTIONS"/);
assert.match(source, /Content-Type/);
assert.match(source, /Cache-Control/);

console.log("LUZACODE AI CORS: helper definido, apenas origens Preview HTTPS e preflight POST/OPTIONS — contrato aprovado.");
