import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const sourceHtml = await readFile(join(root, "index.html"), "utf8");
const outputHtml = await readFile(join(root, "dist", "index.html"), "utf8");

assert.equal((sourceHtml.match(/id="dashboardReactIsland"/g) ?? []).length, 1,
  "O Dashboard deve ter exactamente um ponto de montagem React.");
assert.match(sourceHtml, /<script type="module" src="\/src\/main\.tsx"><\/script>/,
  "A entrada TypeScript/React deve estar ligada ao HTML.");
assert.match(sourceHtml, /id="authGate"/, "O fluxo de autenticação legado deve permanecer no HTML.");
assert.match(sourceHtml, /id="projectEditorHost"/, "O alojamento do editor de projecto deve permanecer no HTML.");
assert.match(sourceHtml, /id="aiPermissionsModal"/, "O painel de permissões da IA deve permanecer no HTML.");

const expectedLegacyAssets = [
  "_headers",
  "app.js",
  "profile.js",
  "fase8.js",
  "supabase-client.js",
  "supabase-data.js",
  "runtime-config.js",
  "browser-runtime.js",
  "runtime-client.js",
  "runtime-lsp-client.js",
  "editor-codemirror.mjs"
];

for (const asset of expectedLegacyAssets) {
  await access(join(root, "dist", asset));
}

assert.doesNotMatch(outputHtml, /\/src\/main\.tsx/,
  "O browser não deve receber ficheiros TSX sem compilação.");
assert.match(outputHtml, /assets\/.*\.js/,
  "O bundle JavaScript de React deve estar incluído no HTML compilado.");

const assetDirectory = join(root, "dist", "assets");
const bundledFiles = await readdir(assetDirectory);
const javascriptBundle = bundledFiles.find((file) => file.endsWith(".js"));
assert.ok(javascriptBundle, "O bundle JavaScript de React deve existir.");
const bundledCode = await readFile(join(assetDirectory, javascriptBundle), "utf8");
assert.match(bundledCode, /O que vamos construir/,
  "O conteúdo do Dashboard React deve estar no bundle final.");

process.stdout.write("Fase 2: integração React, rotas legadas e recursos preservados.\n");
