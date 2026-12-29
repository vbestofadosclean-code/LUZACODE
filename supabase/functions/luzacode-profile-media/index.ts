import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.49.8";

const BUCKET = "profile-media";
const MAX_BYTES = 5 * 1024 * 1024;
const MIME_EXTENSIONS: Record<string, string[]> = {
  "image/webp": ["webp"],
  "image/jpeg": ["jpg", "jpeg"],
  "image/png": ["png"],
  "image/avif": ["avif"],
};

function isAllowedOrigin(value: string) {
  try {
    const origin = new URL(value);
    const host = origin.hostname.toLowerCase();
    return origin.protocol === "https:" && !origin.port &&
      (host === "luzacode-preview.pages.dev" ||
       host.endsWith(".luzacode-preview.pages.dev") ||
       host === "luzacode.pages.dev");
  } catch { return false; }
}

function corsHeaders(origin: string) {
  const headers: Record<string, string> = {
    "Vary": "Origin",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "authorization, apikey, x-client-info, content-type",
    "Access-Control-Max-Age": "600",
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  };
  if (isAllowedOrigin(origin)) headers["Access-Control-Allow-Origin"] = origin;
  return headers;
}

function reply(body: Record<string, unknown>, status: number, headers: Record<string, string>) {
  return new Response(JSON.stringify(body), { status, headers });
}

function publicClient() {
  const url = Deno.env.get("SUPABASE_URL") || "";
  const key = Deno.env.get("SUPABASE_PUBLISHABLE_KEY") || Deno.env.get("SUPABASE_ANON_KEY") || "";
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url) || !key) {
    throw new Error("A autenticação de perfil não está configurada.");
  }
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
}

function adminClient() {
  const url = Deno.env.get("SUPABASE_URL") || "";
  let key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  if (!key) {
    try { key = String(JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}").default || ""); }
    catch { key = ""; }
  }
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url) || !key) {
    throw new Error("O armazenamento público do perfil não está configurado.");
  }
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
}

function validatePath(path: string, userId: string) {
  const value = String(path || "");
  const match = value.match(/^([0-9a-f-]{36})\/profile\/(avatar|cover)\.(webp|png|jpe?g|avif)$/i);
  if (!match || match[1] !== userId) throw new Error("O caminho da imagem não pertence à conta autenticada.");
  return value;
}

function decodeBase64(value: string) {
  const text = String(value || "");
  if (!text || text.length > Math.ceil(MAX_BYTES * 4 / 3) + 8 || !/^[A-Za-z0-9+/]+={0,2}$/.test(text)) {
    throw new Error("A imagem enviada não tem um formato válido.");
  }
  const binary = atob(text);
  if (binary.length > MAX_BYTES) throw new Error("A imagem final deve ter no máximo 5 MB.");
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

Deno.serve(async (request: Request) => {
  const origin = request.headers.get("Origin") || "";
  const headers = corsHeaders(origin);
  if (request.method === "OPTIONS") {
    if (!isAllowedOrigin(origin)) return new Response(null, { status: 403, headers });
    return new Response(null, { status: 204, headers });
  }
  if (!isAllowedOrigin(origin)) return reply({ ok: false, error: "Origem não autorizada." }, 403, headers);
  if (request.method !== "POST") return reply({ ok: false, error: "Método não permitido." }, 405, headers);

  try {
    const length = Number(request.headers.get("Content-Length") || 0);
    if (length > 7 * 1024 * 1024) return reply({ ok: false, error: "O pedido excede o limite permitido." }, 413, headers);
    const raw = await request.text();
    if (raw.length > 7 * 1024 * 1024) return reply({ ok: false, error: "O pedido excede o limite permitido." }, 413, headers);
    const body = JSON.parse(raw) as Record<string, unknown>;

    const authHeader = request.headers.get("Authorization") || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
    if (!token || token.length > 8192) return reply({ ok: false, error: "Inicia sessão novamente." }, 401, headers);

    const authClient = publicClient();
    const { data: authData, error: authError } = await authClient.auth.getUser(token);
    if (authError || !authData?.user?.id) return reply({ ok: false, error: "A sessão não é válida." }, 401, headers);
    const userId = authData.user.id;
    const path = validatePath(String(body.path || ""), userId);
    const admin = adminClient();
    const storage = admin.storage.from(BUCKET);

    if (body.action === "delete") {
      const { error } = await storage.remove([path]);
      if (error) throw error;
      return reply({ ok: true, action: "delete" }, 200, headers);
    }

    if (body.action !== "upload") return reply({ ok: false, error: "Acção não reconhecida." }, 400, headers);
    const contentType = String(body.contentType || "").toLowerCase();
    const extension = path.split(".").pop()?.toLowerCase() || "";
    if (!MIME_EXTENSIONS[contentType]?.includes(extension)) {
      return reply({ ok: false, error: "O tipo de imagem não corresponde ao ficheiro." }, 400, headers);
    }
    const bytes = decodeBase64(String(body.data || ""));
    const { error } = await storage.upload(path, bytes, {
      upsert: true,
      contentType,
      cacheControl: "3600",
    });
    if (error) throw error;
    return reply({
      ok: true,
      action: "upload",
      path,
      publicUrl: storage.getPublicUrl(path).data.publicUrl,
    }, 200, headers);
  } catch (error) {
    console.error("Profile media error:", error instanceof Error ? error.message : "unknown");
    return reply({ ok: false, error: error instanceof Error ? error.message : "Não foi possível actualizar a imagem." }, 400, headers);
  }
});
