"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const source = fs.readFileSync(path.join(__dirname, "../browser-runtime.js"), "utf8");
const context = { window: {}, console };
vm.runInNewContext(source, context, { filename: "browser-runtime.js" });
const runtime = context.window.LuzaBrowserRuntime;
assert.ok(runtime, "O runtime do navegador deve expor a sua API.");
const projectPaths = new Set([
  "src/main.jsx",
  "src/App.jsx",
  "src/components/Card.jsx",
  "App.jsx"
]);
assert.equal(runtime.resolveProjectImportPath("/__luzacode_entry__.jsx", "./src/main.jsx", projectPaths), "src/main.jsx",
  "O importador absoluto gerado pelo esbuild deve resolver o caminho a partir da raiz.");
assert.equal(runtime.resolveProjectImportPath("__luzacode_entry__.jsx", "./src/main.jsx", projectPaths), "src/main.jsx",
  "O importador sem barra inicial também deve resolver o ficheiro da raiz.");
assert.equal(runtime.resolveProjectImportPath("/src/main.jsx", "./App.jsx", projectPaths), "src/App.jsx",
  "Imports locais devem resolver relativamente à pasta do ficheiro importador.");
assert.equal(runtime.resolveProjectImportPath("/src/components/Card.jsx", "../App.jsx", projectPaths), "src/App.jsx",
  "Imports relativos com subida de uma pasta devem permanecer dentro do projecto.");
assert.equal(runtime.resolveProjectImportPath("/__luzacode_entry__.jsx", "../secret.js", projectPaths), "",
  "Imports que tentem sair da raiz do projecto devem ser rejeitados.");

for (const templateId of ["react-vite","vue-vite","nextjs-app","expo-mobile","phaser-game","playcanvas-game"]) assert.equal(runtime.supports({ templateId }), true, templateId);
for (const templateId of ["astro-site","sveltekit-site","static-site","unknown"]) assert.equal(runtime.supports({ templateId }), false, templateId);
const project = { templateId: "react-vite", name: "Teste React" };
const files = [
  { path: "src/main.jsx", content: 'import App from "./App.jsx";' },
  { path: "src/App.jsx", content: "export default function App(){ return <h1>Olá</h1>; }" }
];
const document = runtime.createDocument(project, files);
assert.match(document, /esbuild-wasm@0\.28\.2/);
assert.match(document, /react-dom@19\.3\.0\/client/);
assert.match(document, /luzacode-payload/);
assert.match(document, /wasm-unsafe-eval/);
assert.match(document, /luzacode-browser-project/);
assert.match(document, /resolveProjectImportPath/);
assert.match(document, /parent\.postMessage/);
assert.doesNotMatch(document, /allow-same-origin/);
const malicious = runtime.createDocument(project, [{ path: "src/main.jsx", content: '</script><script>alert("x")</script>' }]);
assert.doesNotMatch(malicious, /<\/script><script>alert/);
assert.match(malicious, /\\u003c\/script/);
assert.throws(() => runtime.createDocument(project, [{ path: "../secret.js", content: "x" }]), /Caminho de ficheiro inválido/);
assert.throws(() => runtime.createDocument(project, [{ path: ".env", content: "secret" }]), /segredos/);
assert.throws(() => runtime.createDocument(project, [{ path: "src/a.js", content: "x" }, { path: "src/a.js", content: "y" }]), /mais de um ficheiro/);
assert.throws(() => runtime.createDocument(project, [{ path: "src/main.jsx", content: "x".repeat(1500001) }]), /limite individual/);
assert.throws(() => runtime.createDocument(project, Array.from({ length: 181 }, (_, i) => ({ path: "f" + i + ".js", content: "x" }))), /limite de 180 ficheiros/);
assert.throws(() => runtime.createDocument({ templateId: "astro-site" }, files), /não é suportado/);
const vueDocument = runtime.createDocument({ templateId: "vue-vite" }, [
  { path: "src/main.js", content: 'import { createApp } from "vue"; import App from "./App.vue"; createApp(App).mount("#app");' },
  { path: "src/App.vue", content: "<template><h1>Vue</h1></template>" }
]);
assert.match(vueDocument, /@vue\/compiler-sfc@3\.5\.48/);
assert.match(vueDocument, /compileScript/);
const expoDocument = runtime.createDocument({ templateId: "expo-mobile" }, [{ path: "App.js", content: "export default function App(){ return null; }" }]);
assert.match(expoDocument, /react-native-web@0\.21\.0/);
console.log("Runtime gratuito no navegador: compatibilidade, limites, isolamento e geração do Preview — aprovado.");
