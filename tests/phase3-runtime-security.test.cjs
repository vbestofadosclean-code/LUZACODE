const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

(async () => {
  const policy = await import("../runtime/worker/src/policy.mjs");
  const validPaths = [
    "package.json",
    "src/App.jsx",
    "app/page.jsx",
    "public/images/logo.svg",
    "README.md"
  ];
  for (const value of validPaths) assert.equal(policy.isSafeProjectPath(value), true, value);

  const blockedPaths = [
    "../secret.txt",
    "/etc/passwd",
    "src/../../etc/passwd",
    "node_modules/pkg/index.js",
    ".env",
    ".env.local",
    "server/.npmrc",
    "keys/id_rsa",
    "certs/private.pem",
    "cache/.next/cache/data",
    "folder\\file.js",
    "bad\0name.js"
  ];
  for (const value of blockedPaths) assert.equal(policy.isSafeProjectPath(value), false, value);

  const valid = policy.normalizeProjectPayload({
    templateId: "react-vite",
    files: [
      { path: "package.json", encoding: "utf8", content: JSON.stringify({ private: true, dependencies: { react: "19.3.0" } }) },
      { path: "src/App.jsx", encoding: "utf8", content: "export default function App(){ return null }" }
    ]
  });
  assert.equal(valid.templateId, "react-vite");
  assert.equal(valid.files.length, 2);

  assert.throws(() => policy.normalizeProjectPayload({
    templateId: "not-supported",
    files: [{ path: "package.json", content: "{}" }]
  }), /runtime compatível/);

  assert.throws(() => policy.normalizeProjectPayload({
    templateId: "react-vite",
    files: [{ path: "../package.json", content: "{}" }]
  }), /Caminho de ficheiro/);

  assert.throws(() => policy.normalizeProjectPayload({
    templateId: "react-vite",
    files: [{ path: "package.json", encoding: "base64", content: "###" }]
  }), /base64/);

  assert.throws(() => policy.normalizeProjectPayload({
    templateId: "react-vite",
    files: [{ path: "package.json", content: "{" }]
  }), /JSON inválido/);

  const vite = policy.runtimeCommand("react-vite", "/preview/p-test/token/");
  assert.deepEqual(vite.argv.slice(0, 4), ["npm", "run", "dev", "--"]);
  assert.equal(vite.argv.includes("--host"), true);
  assert.equal(vite.argv.includes("--strictPort"), true);

  const next = policy.runtimeCommand("nextjs-app", "/preview/p-test/token/");
  assert.equal(next.argv[0], "npm");
  assert.equal(next.env.NEXT_PUBLIC_BASE_PATH, "/preview/p-test/token");

  const expo = policy.runtimeCommand("expo-mobile", "/preview/p-test/token/");
  assert.deepEqual(expo.argv, ["npm", "run", "build"]);
  assert.equal(policy.supportedLspLanguage("typescript"), true);
  assert.equal(policy.supportedLspLanguage("python"), true);
  assert.equal(policy.supportedLspLanguage("bash"), false);

  const worker = fs.readFileSync(path.join(__dirname, "../runtime/worker/src/index.js"), "utf8");
  const docker = fs.readFileSync(path.join(__dirname, "../runtime/worker/Dockerfile"), "utf8");
  const bridge = fs.readFileSync(path.join(__dirname, "../runtime/worker/container/lsp-bridge.cjs"), "utf8");
  assert.match(worker, /enableInternet:\s*false/);
  assert.match(worker, /--ignore-scripts/);
  assert.match(worker, /interceptOutboundHttps\("\*"/);
  assert.match(worker, /auth\/v1\/user/);
  assert.match(worker, /runtime:preview-token/);
  assert.match(worker, /runtime:lsp-ticket/);
  assert.match(worker, /MAX_REQUEST_BYTES/);
  assert.match(docker, /cloudflare\/sandbox:1\.0\.1/);
  assert.match(docker, /typescript-language-server/);
  assert.match(bridge, /Content-Length/);
  assert.match(bridge, /MAX_MESSAGE_BYTES/);

  const app = fs.readFileSync(path.join(__dirname, "../app.js"), "utf8");
  const index = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");
  const editor = fs.readFileSync(path.join(__dirname, "../editor-codemirror.mjs"), "utf8");
  assert.match(app, /executeBrowserRuntimeProject/);
  assert.match(app, /LuzaBrowserRuntime/);
  assert.doesNotMatch(app, /executeRuntimeProject\("start"\)/);
  assert.match(app, /function updateRuntimeControls\(\)/);
  assert.match(index, /runtime-client\.js/);
  assert.match(index, /id="buildBtn"/);
  assert.match(editor, /LuzaRuntimeLsp\?\.documentChanged/);

  console.log("Fase 3 runtime: políticas de ficheiros, limites, egress, autenticação, preview e LSP validados.");
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
