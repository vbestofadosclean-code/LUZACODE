import { copyFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputRoot = resolve(repositoryRoot, "dist");

// Scripts clássicos continuam a executar na mesma ordem depois do build Vite.
// Copiá-los sem transformação preserva os contratos globais da aplicação.
const legacyAssets = [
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

for (const asset of legacyAssets) {
  const source = resolve(repositoryRoot, asset);
  const destination = resolve(outputRoot, asset);
  await mkdir(dirname(destination), { recursive: true });
  await copyFile(source, destination);
}

process.stdout.write(`Recursos legados preservados: ${legacyAssets.length}\n`);
