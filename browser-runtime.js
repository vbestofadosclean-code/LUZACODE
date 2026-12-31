(function (window) {
  "use strict";
  const SUPPORTED = new Set(["react-vite","vue-vite","nextjs-app","expo-mobile","phaser-game","playcanvas-game"]);
  const MAX_FILES = 180, MAX_FILE_CHARS = 1500000, MAX_TOTAL_CHARS = 4500000;

  function supports(project) {
    return !!project && SUPPORTED.has(String(project.templateId || ""));
  }
  function safeProjectFiles(sourceFiles) {
    if (!Array.isArray(sourceFiles) || sourceFiles.length === 0) throw new Error("O projecto não contém ficheiros para executar.");
    if (sourceFiles.length > MAX_FILES) throw new Error("O projecto ultrapassa o limite de " + MAX_FILES + " ficheiros no runtime gratuito.");
    const seen = new Set();
    let total = 0;
    return sourceFiles.map((file) => {
      const path = String(file.path || file.name || "").trim().replace(/\\/g, "/");
      const parts = path.split("/");
      if (!path || path.startsWith("/") || parts.some((part) => !part || part === "." || part === "..")) throw new Error("Caminho de ficheiro inválido: " + (path || "(vazio)"));
      if (parts.some((part) => /^\.env(?:\.|$)/i.test(part) || /^\.npmrc$/i.test(part) || /^\.git$/i.test(part) || /^node_modules$/i.test(part))) throw new Error("O runtime não envia ficheiros de segredos, dependências instaladas ou metadados Git: " + path);
      if (seen.has(path)) throw new Error("Existe mais de um ficheiro com o caminho " + path + ".");
      seen.add(path);
      const content = String(file.content || "");
      if (content.length > MAX_FILE_CHARS) throw new Error("O ficheiro " + path + " excede o limite individual do runtime.");
      total += content.length;
      if (total > MAX_TOTAL_CHARS) throw new Error("O projecto excede o limite de conteúdo do runtime gratuito.");
      return { path, content, binary: file.binary === true, mimeType: String(file.mimeType || "application/octet-stream") };
    });
  }
  function importMapFor(templateId) {
    const imports = {};
    if (["react-vite","nextjs-app","expo-mobile"].includes(templateId)) {
      imports.react = "https://esm.sh/react@19.3.0";
      imports["react-dom"] = "https://esm.sh/react-dom@19.3.0?external=react";
      imports["react-dom/client"] = "https://esm.sh/react-dom@19.3.0/client?external=react";
      imports["react/jsx-runtime"] = "https://esm.sh/react@19.3.0/jsx-runtime?external=react";
      imports["react/jsx-dev-runtime"] = "https://esm.sh/react@19.3.0/jsx-dev-runtime?external=react";
    }
    if (templateId === "vue-vite") imports.vue = "https://esm.sh/vue@3.5.48?bundle";
    if (templateId === "expo-mobile") imports["react-native"] = "https://esm.sh/react-native-web@0.21.0?external=react,react-dom";
    if (templateId === "phaser-game") imports.phaser = "https://esm.sh/phaser@4.3.0?bundle";
    if (templateId === "playcanvas-game") imports.playcanvas = "https://esm.sh/playcanvas@2.25.0?bundle";
    return { imports };
  }
  function entryFor(templateId) {
    if (templateId === "react-vite") return { source: 'import "./src/main.jsx";', root: '<div id="root"></div>' };
    if (templateId === "vue-vite") return { source: 'import "./src/main.js";', root: '<div id="app"></div>' };
    if (templateId === "nextjs-app") return {
      source: ['import React from "react";','import { createRoot } from "react-dom/client";','import Page from "./app/page.jsx";','import "./app/globals.css";','const root = document.getElementById("root");','if (!root) throw new Error("Elemento #root não encontrado.");',"createRoot(root).render(React.createElement(Page));"].join("\n"),
      root: '<div id="root"></div>'
    };
    if (templateId === "expo-mobile") return {
      source: ['import React from "react";','import { createRoot } from "react-dom/client";','import App from "./App.js";','const root = document.getElementById("root");','if (!root) throw new Error("Elemento #root não encontrado.");',"createRoot(root).render(React.createElement(App));"].join("\n"),
      root: '<div id="root"></div>'
    };
    if (templateId === "phaser-game") return { source: 'import "./src/main.js";', root: '<div id="game"></div>' };
    if (templateId === "playcanvas-game") return { source: 'import "./src/main.js";', root: '<canvas id="application-canvas"></canvas>' };
    throw new Error("Este modelo ainda não é suportado pelo runtime gratuito do navegador.");
  }
  function jsonForScript(value) {
    return JSON.stringify(value).replace(/[<>&\u2028\u2029]/g, (char) => {
      const escapes = { "<": "\\u003c", ">": "\\u003e", "&": "\\u0026", "\u2028": "\\u2028", "\u2029": "\\u2029" };
      return escapes[char];
    });
  }
function resolveProjectImportPath(importer, specifier, filePaths) {
  const requested = String(specifier || "").replace(/\\/g, "/");
  if (!requested) return "";

  let cleanImporter = String(importer || "").replace(/\\/g, "/");
  while (cleanImporter.startsWith("/")) cleanImporter = cleanImporter.slice(1);

  const segments = requested.startsWith("/")
    ? []
    : cleanImporter.split("/").filter(Boolean).slice(0, -1);

  let cleanRequested = requested;
  while (cleanRequested.startsWith("/")) cleanRequested = cleanRequested.slice(1);
  for (const part of cleanRequested.split("/")) {
    if (!part || part === ".") continue;
    if (part === "..") {
      if (!segments.length) return "";
      segments.pop();
    } else {
      segments.push(part);
    }
  }

  const base = segments.join("/");
  const candidates = [
    base, base + ".js", base + ".jsx", base + ".ts", base + ".tsx",
    base + ".mjs", base + ".vue", base + ".css", base + ".json",
    base + "/index.js", base + "/index.jsx", base + "/index.ts"
  ];
  for (const candidate of candidates) {
    if (filePaths.has(candidate)) return candidate;
  }
  return "";
}

  function createDocument(project, sourceFiles) {
    if (!supports(project)) throw new Error("Este modelo ainda não é suportado pelo runtime gratuito do navegador.");
    const templateId = String(project.templateId), files = safeProjectFiles(sourceFiles), entry = entryFor(templateId);
    const payload = { templateId, files }, importMap = importMapFor(templateId);
    const bootstrap = [
      "(async function () {",
      '  "use strict";',
      '  const send = (type, value) => { try { parent.postMessage({ type, data: String(value || "").slice(0, 5000) }, "*"); } catch (_) {} };',
      '  const original = { log: console.log.bind(console), info: console.info.bind(console), warn: console.warn.bind(console), error: console.error.bind(console) };',
      '  ["log", "info", "warn", "error"].forEach((level) => { console[level] = (...args) => { original[level](...args); send(level === "error" ? "error" : "log", args.map((item) => { try { return typeof item === "string" ? item : JSON.stringify(item); } catch (_) { return String(item); } }).join(" ")); }; });',
      '  window.addEventListener("error", (event) => send("error", event.message || "Erro na pré-visualização"));',
      '  window.addEventListener("unhandledrejection", (event) => send("error", event.reason && event.reason.message ? event.reason.message : event.reason));',
      '  const payload = JSON.parse(document.getElementById("luzacode-payload").textContent);',
      '  const files = new Map(payload.files.map((file) => [file.path, file]));',
      '  const allowedPackages = new Set(["react","react-dom","react-dom/client","react/jsx-runtime","react/jsx-dev-runtime","vue","react-native","phaser","playcanvas"]);',
      '  const fail = (message) => { send("error", message); throw new Error(message); };',
      '  const resolveProjectPath = function resolveProjectImportPath(importer, specifier, filePaths) {\n  const requested = String(specifier || "").replace(/\\\\/g, "/");\n  if (!requested) return "";\n\n  let cleanImporter = String(importer || "").replace(/\\\\/g, "/");\n  while (cleanImporter.startsWith("/")) cleanImporter = cleanImporter.slice(1);\n\n  const segments = requested.startsWith("/")\n    ? []\n    : cleanImporter.split("/").filter(Boolean).slice(0, -1);\n\n  let cleanRequested = requested;\n  while (cleanRequested.startsWith("/")) cleanRequested = cleanRequested.slice(1);\n  for (const part of cleanRequested.split("/")) {\n    if (!part || part === ".") continue;\n    if (part === "..") {\n      if (!segments.length) return "";\n      segments.pop();\n    } else {\n      segments.push(part);\n    }\n  }\n\n  const base = segments.join("/");\n  const candidates = [\n    base, base + ".js", base + ".jsx", base + ".ts", base + ".tsx",\n    base + ".mjs", base + ".vue", base + ".css", base + ".json",\n    base + "/index.js", base + "/index.jsx", base + "/index.ts"\n  ];\n  for (const candidate of candidates) {\n    if (filePaths.has(candidate)) return candidate;\n  }\n  return "";\n};',
      '  function hash(value) { let result = 2166136261; for (let i = 0; i < value.length; i++) { result ^= value.charCodeAt(i); result = Math.imul(result, 16777619); } return (result >>> 0).toString(36); }',
      '  let vueCompiler = null;',
      '  async function compileVueSfc(source, path) {',
      '    if (!vueCompiler) vueCompiler = await import("https://esm.sh/@vue/compiler-sfc@3.5.48?bundle");',
      '    const parsed = vueCompiler.parse(source, { filename: path });',
      '    if (parsed.errors && parsed.errors.length) throw new Error("Erro no componente Vue " + path + ": " + parsed.errors.map((item) => item.message || String(item)).join("; "));',
      '    const descriptor = parsed.descriptor;',
      '    if (!descriptor.template) throw new Error("O componente Vue " + path + " precisa de um bloco template.");',
      '    if (descriptor.styles.some((style) => style.src || style.module || (style.lang && style.lang !== "css"))) throw new Error("O runtime Vue suporta CSS normal e scoped; não suporta style src, CSS Modules ou Sass/Less.");',
      '    const id = hash(path + source), scopeId = "data-v-" + id;',
      '    const hasScopedStyle = descriptor.styles.some((style) => style.scoped);',
      '    let code;',
      '    if (descriptor.script || descriptor.scriptSetup) {',
      '      const compiled = vueCompiler.compileScript(descriptor, { id, inlineTemplate: true, templateOptions: { compilerOptions: { scopeId: hasScopedStyle ? scopeId : undefined } } });',
      '      code = compiled.content;',
      '    } else {',
      '      const compiled = vueCompiler.compileTemplate({ source: descriptor.template.content, filename: path, id, compilerOptions: { scopeId: hasScopedStyle ? scopeId : undefined } });',
      '      if (compiled.errors && compiled.errors.length) throw new Error("Erro no template Vue " + path + ": " + compiled.errors.map((item) => item.message || String(item)).join("; "));',
      '      code = "const __sfc_main = {};\\n" + compiled.code + "\\n__sfc_main.render = render;\\nexport default __sfc_main;";',
      '    }',
      '    let css = "";',
      '    for (const style of descriptor.styles) {',
      '      const compiledStyle = vueCompiler.compileStyle({ source: style.content, filename: path, id: scopeId, scoped: !!style.scoped });',
      '      if (compiledStyle.errors && compiledStyle.errors.length) throw new Error("Erro no CSS Vue " + path + ": " + compiledStyle.errors.map((item) => item.message || String(item)).join("; "));',
      '      css += compiledStyle.code + "\\n";',
      '    }',
      '    if (css) code += "\\n;(() => { const style = document.createElement(\\"style\\"); style.textContent = " + JSON.stringify(css) + "; document.head.appendChild(style); })();";',
      '    return code;',
      '  }',
      '  try {',
      '    send("log", "A carregar o compilador WebAssembly…");',
      '    await new Promise((resolve, reject) => { const script = document.createElement("script"); script.src = "https://unpkg.com/esbuild-wasm@0.28.2/lib/browser.min.js"; script.crossOrigin = "anonymous"; script.onload = resolve; script.onerror = () => reject(new Error("Não foi possível carregar esbuild-wasm. Verifique a ligação à Internet.")); document.head.appendChild(script); });',
      '    if (!window.esbuild) fail("O compilador esbuild-wasm não ficou disponível.");',
      '    await window.esbuild.initialize({ wasmURL: "https://unpkg.com/esbuild-wasm@0.28.2/esbuild.wasm", worker: false });',
      '    const entry = ' + JSON.stringify(entry.source) + ';',
      '    const isJsxModel = ["react-vite","nextjs-app","expo-mobile"].includes(payload.templateId);',
      '    const plugin = { name: "luzacode-browser-project", setup(build) {',
      '      build.onResolve({ filter: /.*/ }, (args) => {',
      '        const specifier = String(args.path || "");',
      '        if (specifier.startsWith("./") || specifier.startsWith("../") || specifier.startsWith("/")) {',
      '          const path = resolveProjectPath(args.importer, specifier, files);',
      '          return path ? { path, namespace: "luzacode-project" } : { errors: [{ text: "Ficheiro importado não encontrado: " + specifier + " (em " + args.importer + ")" }] };',
      '        }',
      '        if (allowedPackages.has(specifier)) return { path: specifier, external: true };',
      '        return { errors: [{ text: "Dependência não incluída no runtime gratuito: " + specifier + ". Esta pré-visualização utiliza apenas os pacotes permitidos para este modelo." }] };',
      '      });',
      '      build.onLoad({ filter: /.*/, namespace: "luzacode-project" }, async (args) => {',
      '        const file = files.get(args.path);',
      '        if (!file) return { errors: [{ text: "Ficheiro do projecto não encontrado: " + args.path }] };',
      '        const extension = String(args.path.split(".").pop() || "").toLowerCase();',
      '        if (file.binary) { const bytes = Uint8Array.from(atob(file.content), (char) => char.charCodeAt(0)); return { contents: bytes, loader: "dataurl" }; }',
      '        if (extension === "vue") return { contents: await compileVueSfc(file.content, args.path), loader: "js", resolveDir: "/" };',
      '        const loaders = { js: isJsxModel ? "jsx" : "js", jsx: "jsx", ts: "ts", tsx: "tsx", mjs: "js", css: "css", json: "json", txt: "text" };',
      '        return { contents: file.content, loader: loaders[extension] || "text", resolveDir: "/" };',
      '      });',
      '    } };',
      '    send("log", "A compilar o projecto no navegador…");',
      '    const result = await window.esbuild.build({ stdin: { contents: entry, sourcefile: "__luzacode_entry__.jsx", resolveDir: "/" }, bundle: true, write: false, outfile: "/luzacode-app.js", format: "esm", platform: "browser", target: ["es2020"], jsx: "automatic", minify: false, plugins: [plugin], define: { "process.env.NODE_ENV": "\\"development\\"", "import.meta.env": "{\\"MODE\\":\\"development\\",\\"DEV\\":true,\\"PROD\\":false,\\"BASE_URL\\":\\"/\\"}" } });',
      '    const outputs = result.outputFiles || [], jsOutput = outputs.find((item) => item.path.endsWith(".js")), cssOutput = outputs.find((item) => item.path.endsWith(".css"));',
      '    if (!jsOutput) fail("O compilador não produziu um ficheiro JavaScript para a pré-visualização.");',
      '    if (cssOutput && cssOutput.text) { const style = document.createElement("style"); style.textContent = cssOutput.text; document.head.appendChild(style); }',
      '    const objectUrl = URL.createObjectURL(new Blob([jsOutput.text], { type: "text/javascript" }));',
      '    send("log", "Compilação concluída. A iniciar a aplicação…");',
      '    await import(objectUrl);',
      '    URL.revokeObjectURL(objectUrl);',
      '    send("log", "Pré-visualização activa. A execução está a decorrer no navegador, sem servidor Node.");',
      '  } catch (error) {',
      '    send("error", error && error.message ? error.message : error);',
      '    const panel = document.getElementById("luzacode-runtime-error");',
      '    if (panel) { panel.hidden = false; panel.textContent = error && error.message ? error.message : String(error); }',
      '  }',
      '})();'
    ].join("\n");
    const title = String(project.name || "Projecto LUZACODE").replace(/[<>]/g, "");
    const csp = "default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval' https://unpkg.com https://esm.sh blob:; style-src 'unsafe-inline' https: data: blob:; img-src data: blob: https:; font-src data: blob: https:; connect-src https: wss:; media-src data: blob: https:; frame-src https: blob:; form-action https:;";
    return [
      "<!doctype html><html lang=\"pt-AO\"><head><meta charset=\"utf-8\">",
      "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\">",
      "<meta http-equiv=\"Content-Security-Policy\" content=\"" + csp + "\">",
      "<title>" + title + "</title>",
      "<script type=\"importmap\">" + jsonForScript(importMap) + "</script>",
      "<style>html,body{margin:0;min-height:100%;width:100%;font-family:system-ui,sans-serif}body{min-height:100vh}#luzacode-runtime-error{margin:16px;padding:14px;border:1px solid #ef4444;border-radius:12px;background:#fff1f2;color:#991b1b;white-space:pre-wrap;overflow-wrap:anywhere}#luzacode-runtime-error[hidden]{display:none}</style>",
      "</head><body><div id=\"luzacode-app-root\">" + entry.root + "</div>",
      "<pre id=\"luzacode-runtime-error\" hidden></pre>",
      "<script id=\"luzacode-payload\" type=\"application/json\">" + jsonForScript(payload) + "</script>",
      "<script>" + bootstrap + "</script></body></html>"
    ].join("");
  }

  window.LuzaBrowserRuntime = Object.freeze({
    supports,
    createDocument,
    resolveProjectImportPath,
    supportedTemplates: Object.freeze(Array.from(SUPPORTED))
  });
})(window);
