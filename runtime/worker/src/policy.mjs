export const RUNTIME_TEMPLATES = new Set([
  "astro-site",
  "sveltekit-site",
  "react-vite",
  "vue-vite",
  "nextjs-app",
  "expo-mobile",
  "phaser-game",
  "playcanvas-game"
]);

const BLOCKED_SEGMENTS = new Set([
  ".git", "node_modules", ".next", ".astro", ".svelte-kit",
  ".expo", ".wrangler", "dist", "build", "coverage"
]);
const SECRET_NAMES = [
  /^\.env(?:\..*)?$/i,
  /^\.npmrc$/i,
  /^\.pypirc$/i,
  /^\.netrc$/i,
  /^id_(?:rsa|ed25519|ecdsa)$/i,
  /\.(?:pem|key|p12|pfx|keystore)$/i,
  /(?:^|[._-])secrets?(?:[._-]|$)/i
];

export function isSafeProjectPath(value) {
  if (typeof value !== "string" || !value || value.length > 240) return false;
  if (value.startsWith("/") || value.includes("\\") || value.includes("\0")) return false;
  const parts = value.split("/");
  if (parts.some(part => !part || part === "." || part === ".." || part.length > 100)) return false;
  if (parts.some(part => BLOCKED_SEGMENTS.has(part.toLowerCase()))) return false;
  const basename = parts[parts.length - 1];
  if (SECRET_NAMES.some(pattern => pattern.test(basename))) return false;
  return true;
}

export function normalizeProjectPayload(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw new Error("Pedido de execução inválido.");
  }
  const templateId = String(payload.templateId || "");
  if (!RUNTIME_TEMPLATES.has(templateId)) {
    throw new Error("Este modelo ainda não tem um runtime compatível.");
  }
  if (!Array.isArray(payload.files) || payload.files.length < 1 || payload.files.length > 300) {
    throw new Error("O projecto deve ter entre 1 e 300 ficheiros.");
  }

  const seen = new Set();
  let totalBytes = 0;
  const files = payload.files.map((raw) => {
    if (!raw || typeof raw !== "object") throw new Error("Ficheiro inválido.");
    const path = String(raw.path || "");
    if (!isSafeProjectPath(path)) throw new Error("Caminho de ficheiro não permitido: " + path.slice(0, 80));
    if (seen.has(path)) throw new Error("Existem caminhos repetidos no projecto.");
    seen.add(path);
    const encoding = raw.encoding === "base64" ? "base64" : "utf8";
    const content = String(raw.content ?? "");
    if (encoding === "base64" && !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(content)) {
      throw new Error("O conteúdo base64 de " + path.slice(0, 80) + " é inválido.");
    }
    const estimatedBytes = encoding === "base64"
      ? Math.floor(content.replace(/=+$/, "").length * 3 / 4)
      : new TextEncoder().encode(content).byteLength;
    if (estimatedBytes > 4 * 1024 * 1024) throw new Error("Um ficheiro ultrapassa o limite de 4 MB.");
    totalBytes += estimatedBytes;
    if (totalBytes > 12 * 1024 * 1024) throw new Error("O projecto ultrapassa o limite de 12 MB por execução.");
    return { path, encoding, content };
  });

  if (!seen.has("package.json")) throw new Error("O projecto não contém package.json.");
  const packageFile = files.find(file => file.path === "package.json");
  if (!packageFile || packageFile.encoding !== "utf8") throw new Error("package.json tem de ser um ficheiro de texto.");
  let packageJson;
  try { packageJson = JSON.parse(packageFile.content); }
  catch { throw new Error("package.json contém JSON inválido."); }
  if (!packageJson || typeof packageJson !== "object" || Array.isArray(packageJson)) {
    throw new Error("package.json inválido.");
  }
  return { templateId, files, packageJson, totalBytes };
}

export function runtimeCommand(templateId, basePath) {
  const prefix = String(basePath || "").replace(/\/+$/, "") + "/";
  const viteArgs = ["--host", "0.0.0.0", "--port", "4173", "--strictPort", "--base", prefix];
  switch (templateId) {
    case "react-vite":
    case "vue-vite":
    case "phaser-game":
    case "playcanvas-game":
      return { argv: ["npm", "run", "dev", "--", ...viteArgs], env: {} };
    case "astro-site":
      return { argv: ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "4173", "--base", prefix], env: {} };
    case "sveltekit-site":
      return { argv: ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "4173"], env: { LUZA_PREVIEW_BASE_PATH: prefix.replace(/\/$/, "") } };
    case "nextjs-app":
      return { argv: ["npm", "run", "dev", "--", "--hostname", "0.0.0.0", "--port", "4173"], env: { NEXT_PUBLIC_BASE_PATH: prefix.replace(/\/$/, ""), NEXT_TELEMETRY_DISABLED: "1" } };
    case "expo-mobile":
      return { argv: ["npm", "run", "build"], env: { EXPO_OFFLINE: "1", EXPO_NO_TELEMETRY: "1" } };
    default:
      throw new Error("Comando de execução não permitido para este modelo.");
  }
}

export function supportedLspLanguage(value) {
  return new Set(["javascript", "typescript", "html", "css", "json", "python"]).has(String(value || "").toLowerCase());
}

export function clampLog(value, max = 24000) {
  return String(value || "").slice(-max);
}
