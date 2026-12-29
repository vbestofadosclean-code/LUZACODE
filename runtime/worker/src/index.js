import { DurableObject, WorkerEntrypoint } from "cloudflare:workers";
import { Files } from "@cloudflare/sandbox";
import {
  RUNTIME_TEMPLATES,
  clampLog,
  normalizeProjectPayload,
  runtimeCommand,
  supportedLspLanguage
} from "./policy.mjs";

const WORKSPACE = "/workspace";
const PREVIEW_PORT = 4173;
const LSP_PORT = 9002;
const CONTAINER_IDLE_MS = 5 * 60 * 1000;
const PREVIEW_TOKEN_TTL_MS = 2 * 60 * 60 * 1000;
const LSP_TICKET_TTL_MS = 30 * 60 * 1000;
const MAX_REQUEST_BYTES = 16 * 1024 * 1024;
const PREVIEW_NAME = /^[a-z0-9][a-z0-9-]{0,62}$/;
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function json(data, status = 200, headers = {}) {
  return Response.json(data, { status, headers });
}

function constantTimeEqual(left, right) {
  if (typeof left !== "string" || typeof right !== "string" || left.length !== right.length) return false;
  let difference = 0;
  for (let i = 0; i < left.length; i++) difference |= left.charCodeAt(i) ^ right.charCodeAt(i);
  return difference === 0;
}

async function sha256(value) {
  const bytes = new TextEncoder().encode(String(value));
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}

function randomToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
}

function allowedOrigin(origin, env) {
  if (!origin) return false;
  let parsed;
  try { parsed = new URL(origin); } catch { return false; }
  if (parsed.protocol !== "https:" || parsed.username || parsed.password) return false;
  const hostname = parsed.hostname.toLowerCase();
  if (hostname === "luzacode-preview.pages.dev" ||
      hostname.endsWith(".luzacode-preview.pages.dev")) return true;
  const configured = String(env.ALLOWED_APP_ORIGINS || "")
    .split(",").map(value => value.trim()).filter(Boolean);
  return configured.includes(origin);
}

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin") || "";
  const headers = new Headers({
    "Vary": "Origin",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Authorization, Content-Type",
    "Access-Control-Max-Age": "600"
  });
  if (allowedOrigin(origin, env)) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Expose-Headers", "Content-Type");
  }
  return headers;
}

function withCors(response, request, env) {
  if (response.status === 101) return response;
  const headers = new Headers(response.headers);
  for (const [key, value] of corsHeaders(request, env)) headers.set(key, value);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}

async function authenticate(request, env) {
  const authorization = request.headers.get("Authorization") || "";
  const match = /^Bearer\s+([^\s]+)$/i.exec(authorization);
  if (!match) return null;
  if (!env.SUPABASE_URL || !env.SUPABASE_ANON_KEY) {
    throw new Error("O serviço de autenticação do runtime ainda não está configurado.");
  }
  const endpoint = String(env.SUPABASE_URL).replace(/\/+$/, "") + "/auth/v1/user";
  const response = await fetch(endpoint, {
    method: "GET",
    headers: {
      apikey: env.SUPABASE_ANON_KEY,
      Authorization: "Bearer " + match[1]
    },
    redirect: "manual"
  });
  if (!response.ok) return null;
  const user = await response.json();
  if (!user || typeof user.id !== "string" || !UUID_PATTERN.test(user.id)) return null;
  return { id: user.id };
}

async function createSandboxName(userId, projectId) {
  const digest = await sha256(userId + ":" + projectId);
  return "p-" + digest.slice(0, 40);
}

function validateProjectId(value) {
  const id = String(value || "").trim();
  if (!id || id.length > 128 || /[\u0000-\u001f]/.test(id)) {
    throw new Error("Identificador do projecto inválido.");
  }
  return id;
}

async function readJson(request) {
  const contentLength = Number(request.headers.get("Content-Length") || 0);
  if (contentLength > MAX_REQUEST_BYTES) throw new Error("O projecto ultrapassa o limite de 16 MB.");
  const raw = await request.text();
  if (new TextEncoder().encode(raw).byteLength > MAX_REQUEST_BYTES) {
    throw new Error("O projecto ultrapassa o limite de 16 MB.");
  }
  try { return JSON.parse(raw); }
  catch { throw new Error("O pedido contém JSON inválido."); }
}

function normalizeLanguage(value) {
  const language = String(value || "").toLowerCase();
  if (!supportedLspLanguage(language)) throw new Error("Esta linguagem ainda não tem servidor LSP.");
  return language;
}

async function handleApi(request, env, ctx, url) {
  if (request.method === "OPTIONS") return new Response(null, { status: 204 });
  if (url.pathname === "/health" && request.method === "GET") {
    return json({ ok: true, service: "luzacode-runtime", version: "1.0.0" });
  }

  const previewMatch = /^\/preview\/([a-z0-9-]{1,63})\/([a-f0-9]{64})(\/.*)?$/.exec(url.pathname);
  if (previewMatch && (request.method === "GET" || request.method === "HEAD")) {
    if (!PREVIEW_NAME.test(previewMatch[1])) return new Response("Not found", { status: 404 });
    const sandbox = ctx.exports.RuntimeSandbox.getByName(previewMatch[1]);
    return await sandbox.handlePreview(request, previewMatch[2], previewMatch[3] || "/");
  }

  const lspMatch = /^\/api\/lsp\/([a-z0-9-]{1,63})\/([a-f0-9]{64})\/(javascript|typescript|html|css|json|python)$/.exec(url.pathname);
  if (lspMatch && request.headers.get("Upgrade")?.toLowerCase() === "websocket") {
    const sandbox = ctx.exports.RuntimeSandbox.getByName(lspMatch[1]);
    return await sandbox.handleLsp(request, lspMatch[2], lspMatch[3]);
  }

  const action = /^\/api\/runtime\/(start|build|stop)$/.exec(url.pathname);
  if (!action || request.method !== "POST") return json({ error: "Endpoint não encontrado." }, 404);

  let user;
  try { user = await authenticate(request, env); }
  catch (error) { return json({ error: error.message }, 503); }
  if (!user) return json({ error: "Sessão inválida ou terminada. Entre novamente no LUZACODE." }, 401);

  const body = await readJson(request);
  const projectId = validateProjectId(body.projectId);
  const sandboxName = await createSandboxName(user.id, projectId);
  const sandbox = ctx.exports.RuntimeSandbox.getByName(sandboxName);

  const quotaName = "u-" + (await sha256(user.id)).slice(0, 40);
  const quota = ctx.exports.RuntimeQuota.getByName(quotaName);
  if (action[1] === "stop") {
    await sandbox.stopProject();
    await quota.release(sandboxName);
    return json({ ok: true, stopped: true });
  }

  if (action[1] === "build") {
    const result = await sandbox.buildProject(body.projectRevision || "");
    return json(result);
  }

  const payload = normalizeProjectPayload({
    templateId: body.templateId,
    files: body.files
  });
  const previewToken = randomToken();
  const lspTicket = randomToken();
  const basePath = "/preview/" + sandboxName + "/" + previewToken + "/";
  await quota.reserve(sandboxName);
  let result;
  try {
    result = await sandbox.startProject({
      templateId: payload.templateId,
      files: payload.files,
      packageJson: payload.packageJson,
      previewToken,
      lspTicket,
      basePath
    });
  } catch (error) {
    await quota.release(sandboxName);
    throw error;
  }
  const origin = url.origin;
  return json({
    ok: true,
    previewUrl: origin + basePath,
    lspUrl: origin.replace(/^https:/, "wss:") + "/api/lsp/" + sandboxName + "/" + lspTicket,
    sandboxName,
    logs: result.logs
  });
}

export class DenyEgress extends WorkerEntrypoint {
  fetch() {
    return new Response("Outbound network access is disabled for project containers.", {
      status: 403,
      headers: { "cache-control": "no-store" }
    });
  }
}

export class NpmRegistryGateway extends WorkerEntrypoint {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.protocol !== "https:" || url.hostname !== "registry.npmjs.org" ||
        !["GET", "HEAD"].includes(request.method) ||
        request.headers.has("authorization") || request.headers.has("cookie")) {
      return new Response("Package registry request denied.", { status: 403 });
    }
    const headers = new Headers(request.headers);
    headers.delete("authorization");
    headers.delete("cookie");
    headers.delete("proxy-authorization");
    headers.delete("x-forwarded-for");
    return fetch(new Request(url, { method: request.method, headers }), { redirect: "manual" });
  }
}

export class RuntimeQuota extends DurableObject {
  async reserve(sandboxName) {
    if (!PREVIEW_NAME.test(sandboxName)) throw new Error("Identificador de runtime inválido.");
    const now = Date.now();
    const leases = (await this.ctx.storage.get("runtime:leases")) || {};
    for (const [key, expiry] of Object.entries(leases)) {
      if (!Number.isFinite(Number(expiry)) || Number(expiry) <= now) delete leases[key];
    }
    if (!Object.prototype.hasOwnProperty.call(leases, sandboxName) && Object.keys(leases).length >= 2) {
      await this.ctx.storage.put("runtime:leases", leases);
      throw new Error("Limite de dois ambientes activos por conta. Pare um projecto antes de iniciar outro.");
    }
    leases[sandboxName] = now + PREVIEW_TOKEN_TTL_MS;
    await this.ctx.storage.put("runtime:leases", leases);
    return { active: Object.keys(leases).length, limit: 2 };
  }

  async release(sandboxName) {
    const leases = (await this.ctx.storage.get("runtime:leases")) || {};
    delete leases[sandboxName];
    await this.ctx.storage.put("runtime:leases", leases);
    return { released: true };
  }
}

export class RuntimeSandbox extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.files = new Files(ctx.container);
    this.lock = Promise.resolve();
  }

  async withLock(operation) {
    const previous = this.lock;
    let release;
    this.lock = new Promise(resolve => { release = resolve; });
    await previous;
    try { return await operation(); }
    finally { release(); }
  }

  async ensureContainer() {
    const container = this.ctx.container;
    if (!container) throw new Error("O contentor de execução não está disponível.");
    if (!container.running) {
      const deny = this.ctx.exports.DenyEgress();
      await container.interceptAllOutboundHttp(deny);
      // Register the exact host before the wildcard; the wildcard is the deny-by-default rule.
      await container.interceptOutboundHttps(
        "registry.npmjs.org",
        this.ctx.exports.NpmRegistryGateway()
      );
      await container.interceptOutboundHttps("*", deny);
      container.start({
        image: container.images.runtime,
        entrypoint: ["sleep", "infinity"],
        instance: "basic",
        enableInternet: false
      });
    }
    await container.setInactivityTimeout(CONTAINER_IDLE_MS);
    return container;
  }

  async installDependencies(packageJson) {
    const dependencies = [
      packageJson.dependencies || {},
      packageJson.devDependencies || {},
      packageJson.optionalDependencies || {},
      packageJson.peerDependencies || {}
    ];
    let count = 0;
    for (const dependencyMap of dependencies) {
      if (!dependencyMap || typeof dependencyMap !== "object" || Array.isArray(dependencyMap)) {
        throw new Error("O mapa de dependências é inválido.");
      }
      for (const [name, version] of Object.entries(dependencyMap)) {
        count++;
        if (!/^(@[a-z0-9._-]+\/)?[a-z0-9._-]+$/i.test(name) ||
            typeof version !== "string" || version.length > 100 ||
            !/^[~^<>=*|\s0-9.xXv+-]+$/.test(version) ||
            /(?:git\+|https?:|file:|workspace:|link:|\.\.)/i.test(version)) {
          throw new Error("Dependência não permitida: " + String(name).slice(0, 80));
        }
      }
    }
    if (count > 180) throw new Error("O projecto excede o limite de 180 dependências declaradas.");

    const container = this.ctx.container;
    const process = await container.exec([
      "npm", "install", "--ignore-scripts", "--no-audit", "--no-fund",
      "--registry=https://registry.npmjs.org"
    ], {
      cwd: WORKSPACE,
      timeout: 180000,
      env: { NODE_EXTRA_CA_CERTS: "/etc/cloudflare/certs/cloudflare-containers-ca.crt" }
    });
    const result = await process.output();
    const decoder = new TextDecoder();
    const stdout = clampLog(decoder.decode(result.stdout));
    const stderr = clampLog(decoder.decode(result.stderr));
    if (result.exitCode !== 0) {
      throw new Error("A instalação das dependências falhou. " + clampLog(stderr || stdout, 3000));
    }
    await container.interceptOutboundHttps("registry.npmjs.org", this.ctx.exports.DenyEgress());
    await container.interceptOutboundHttps("registry.npmjs.org", this.ctx.exports.DenyEgress());
    await container.interceptOutboundHttps("*", this.ctx.exports.DenyEgress());
    return clampLog(stdout + (stderr ? "\n" + stderr : ""));
  }

  async writeProjectFiles(files) {
    const container = this.ctx.container;
    const clear = await container.exec([
      "bash", "-lc", "find /workspace -mindepth 1 -maxdepth 1 -exec rm -rf -- {} +"
    ], { cwd: "/" });
    const clearResult = await clear.output();
    if (clearResult.exitCode !== 0) throw new Error("Não foi possível preparar a pasta do projecto.");

    const directories = new Set([WORKSPACE]);
    for (const file of files) {
      const parts = file.path.split("/");
      parts.pop();
      let current = WORKSPACE;
      for (const part of parts) {
        current += "/" + part;
        directories.add(current);
      }
    }
    const mkdir = await container.exec(["mkdir", "-p", ...Array.from(directories)], { cwd: "/" });
    const mkdirResult = await mkdir.output();
    if (mkdirResult.exitCode !== 0) throw new Error("Não foi possível criar as pastas do projecto.");

    for (const file of files) {
      let bytes;
      if (file.encoding === "base64") {
        const binary = atob(file.content);
        bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      } else {
        bytes = new TextEncoder().encode(file.content);
      }
      await this.files.writeFile(WORKSPACE + "/" + file.path, new Blob([bytes]).stream());
    }
  }

  async runCommand(argv, options = {}) {
    const process = await this.ctx.container.exec(argv, {
      cwd: WORKSPACE,
      timeout: options.timeout || 180000,
      env: options.env || {}
    });
    const result = await process.output();
    const decoder = new TextDecoder();
    return {
      exitCode: result.exitCode,
      stdout: clampLog(decoder.decode(result.stdout)),
      stderr: clampLog(decoder.decode(result.stderr))
    };
  }

  async waitForPreview() {
    const port = this.ctx.container.getTcpPort(PREVIEW_PORT);
    let lastError = "A porta da pré-visualização ainda não respondeu.";
    for (let attempt = 0; attempt < 90; attempt++) {
      try {
        const response = await port.fetch("http://container/", {
          signal: AbortSignal.timeout(1200)
        });
        await response.body?.cancel();
        if (response.status >= 200 && response.status < 500) return;
        lastError = "O servidor respondeu com HTTP " + response.status + ".";
      } catch (error) {
        lastError = String(error?.message || error);
      }
      await new Promise(resolve => setTimeout(resolve, 300));
    }
    throw new Error("O servidor do projecto não iniciou. " + lastError);
  }

  async startBackgroundProcess(argv, env = {}) {
    const configuration = {
      argv,
      cwd: WORKSPACE,
      env: {
        NODE_EXTRA_CA_CERTS: "/etc/cloudflare/certs/cloudflare-containers-ca.crt",
        ...env
      }
    };
    const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(configuration))))
      .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
    const process = await this.ctx.container.exec(
      ["node", "/opt/luzacode/launch.cjs", encoded],
      { cwd: WORKSPACE }
    );
    const result = await process.output();
    if (result.exitCode !== 0) {
      throw new Error("Não foi possível iniciar o servidor de pré-visualização.");
    }
  }

  async startProject({ templateId, files, packageJson, previewToken, lspTicket, basePath }) {
    if (!RUNTIME_TEMPLATES.has(templateId)) throw new Error("Modelo não suportado pelo runtime.");
    if (!/^\/[a-z0-9/-]{1,160}\/$/.test(basePath)) throw new Error("Base URL da pré-visualização inválida.");
    return this.withLock(async () => {
      const container = this.ctx.container;
      if (container.running) await container.destroy();
      await this.ensureContainer();
      const sourceFiles = files.map(file => ({ ...file }));
      if (templateId === "expo-mobile") {
        const appConfigFile = sourceFiles.find(file => file.path === "app.json" && file.encoding !== "base64");
        if (!appConfigFile) throw new Error("O modelo Expo precisa de app.json para configurar a pré-visualização.");
        const appConfig = JSON.parse(appConfigFile.content);
        appConfig.expo = appConfig.expo || {};
        appConfig.expo.experiments = { ...(appConfig.expo.experiments || {}), baseUrl: basePath.replace(/\/$/, "") };
        appConfig.expo.web = { ...(appConfig.expo.web || {}), bundler: "metro", output: "single" };
        appConfigFile.content = JSON.stringify(appConfig, null, 2);
      }
      await this.writeProjectFiles(sourceFiles);
      const installLog = await this.installDependencies(packageJson);
      if (templateId === "expo-mobile") {
        const built = await this.runCommand(["npm", "run", "build"], {
          timeout: 240000,
          env: { EXPO_OFFLINE: "1", EXPO_NO_TELEMETRY: "1" }
        });
        if (built.exitCode !== 0) throw new Error("A exportação Web do Expo falhou. " + clampLog(built.stderr || built.stdout, 3000));
        await this.startBackgroundProcess(["node", "/opt/luzacode/static-preview.cjs"]);
      } else {
        const command = runtimeCommand(templateId, basePath);
        await this.startBackgroundProcess(command.argv, command.env);
      }
      await this.startLspBridge();
      await this.waitForPreview();

      const previewHash = await sha256(previewToken);
      const lspHash = await sha256(lspTicket);
      await this.ctx.storage.put("runtime:preview-token", {
        hash: previewHash,
        expiresAt: Date.now() + PREVIEW_TOKEN_TTL_MS
      });
      await this.ctx.storage.put("runtime:lsp-ticket", {
        hash: lspHash,
        expiresAt: Date.now() + LSP_TICKET_TTL_MS
      });
      return { logs: clampLog(installLog, 12000) };
    });
  }

  async startLspBridge() {
    await this.ctx.container.exec(
      ["node", "/opt/luzacode/lsp-bridge.cjs"],
      {
        cwd: WORKSPACE,
        env: { NODE_PATH: "/opt/luzacode/node_modules" }
      }
    );
    const port = this.ctx.container.getTcpPort(LSP_PORT);
    for (let attempt = 0; attempt < 30; attempt++) {
      try {
        const response = await port.fetch("http://container/health", { signal: AbortSignal.timeout(800) });
        const data = await response.json();
        if (response.ok && data.ok) return true;
      } catch {}
      await new Promise(resolve => setTimeout(resolve, 200));
    }
    throw new Error("O servidor LSP não iniciou correctamente.");
  }

  async buildProject() {
    return this.withLock(async () => {
      if (!this.ctx.container.running) throw new Error("Inicie primeiro o projecto antes de criar uma build.");
      const result = await this.runCommand(["npm", "run", "build"], { timeout: 240000 });
      return {
        ok: result.exitCode === 0,
        exitCode: result.exitCode,
        stdout: result.stdout,
        stderr: result.stderr
      };
    });
  }

  async stopProject() {
    return this.withLock(async () => {
      const container = this.ctx.container;
      if (container.running) await container.destroy();
      await this.ctx.storage.delete([
        "runtime:preview-token",
        "runtime:lsp-ticket"
      ]);
      return { ok: true };
    });
  }

  async validateCapability(key, presented) {
    const stored = await this.ctx.storage.get(key);
    if (!stored || Number(stored.expiresAt) < Date.now()) return false;
    const hash = await sha256(presented);
    return constantTimeEqual(hash, stored.hash);
  }

  async handlePreview(request, token, requestedPath) {
    if (!await this.validateCapability("runtime:preview-token", token)) {
      return new Response("Pré-visualização expirada ou inválida.", { status: 404 });
    }
    if (!this.ctx.container.running) {
      return new Response("O ambiente de execução foi encerrado. Execute novamente o projecto.", { status: 410 });
    }
    let decoded;
    try { decoded = decodeURIComponent(requestedPath); }
    catch { return new Response("Caminho inválido.", { status: 400 }); }
    if (decoded.includes("\\") || decoded.includes("\0") || decoded.split("/").some(part => part === "..")) {
      return new Response("Caminho inválido.", { status: 400 });
    }
    const url = new URL(request.url);
    url.protocol = "http:";
    url.hostname = "container";
    url.port = String(PREVIEW_PORT);
    url.pathname = decoded || "/";
    const forwarded = new Request(url, request);
    forwarded.headers.delete("host");
    forwarded.headers.set("x-forwarded-host", new URL(request.url).host);
    const response = await this.ctx.container.getTcpPort(PREVIEW_PORT).fetch(forwarded);
    if (response.status === 101) return response;
    const headers = new Headers(response.headers);
    headers.set("cache-control", "no-store");
    headers.set("x-content-type-options", "nosniff");
    headers.delete("x-frame-options");
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers
    });
  }

  async handleLsp(request, ticket, language) {
    if (!supportedLspLanguage(language) ||
        !await this.validateCapability("runtime:lsp-ticket", ticket) ||
        !this.ctx.container.running) {
      return new Response("LSP indisponível ou ticket expirado.", { status: 404 });
    }
    const url = new URL(request.url);
    url.protocol = "http:";
    url.hostname = "container";
    url.port = String(LSP_PORT);
    url.pathname = "/" + language;
    const forwarded = new Request(url, request);
    forwarded.headers.delete("host");
    return this.ctx.container.getTcpPort(LSP_PORT).fetch(forwarded);
  }

  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return json({ ok: true, running: !!this.ctx.container.running });
    }
    return new Response("Not found", { status: 404 });
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin") || "";
    if (origin && !allowedOrigin(origin, env)) {
      return json({ error: "Origem não autorizada." }, 403);
    }
    let response;
    try {
      response = await handleApi(request, env, ctx, url);
    } catch (error) {
      const message = String(error?.message || "Não foi possível executar o projecto.");
      console.error("luzacode.runtime.request.failed", {
        path: url.pathname,
        message: clampLog(message, 1200)
      });
      response = json({ error: clampLog(message, 3000) }, 400);
    }
    return withCors(response, request, env);
  }
};
