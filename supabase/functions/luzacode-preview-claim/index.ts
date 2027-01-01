import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.49.8";

const previewOriginPattern = /^https:\/\/[a-z0-9-]+\.luzacode-preview\.pages\.dev$/i;
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const noncePattern = /^[a-f0-9]{64}$/i;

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
  if (previewOriginPattern.test(origin)) headers["Access-Control-Allow-Origin"] = origin;
  return headers;
}

function reply(body: Record<string, unknown>, status: number, headers: Record<string, string>) {
  return new Response(JSON.stringify(body), { status, headers });
}

function adminClient() {
  const url = Deno.env.get("SUPABASE_URL") || "";
  let key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  if (!key) {
    try {
      const secretKeys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
      key = String(secretKeys.default || "");
    } catch {
      key = "";
    }
  }
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url) || !key) {
    throw new Error("A função de isolamento do Preview não está configurada.");
  }
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}

Deno.serve(async (request: Request) => {
  const origin = request.headers.get("Origin") || "";
  const headers = corsHeaders(origin);
  if (request.method === "OPTIONS") {
    if (!previewOriginPattern.test(origin)) return new Response(null, { status: 403, headers });
    return new Response(null, { status: 204, headers });
  }
  if (!previewOriginPattern.test(origin)) {
    return reply({ ok: false, error: "Origem de Preview não autorizada." }, 403, headers);
  }
  if (request.method !== "POST") return reply({ ok: false, error: "Método não permitido." }, 405, headers);

  try {
    const length = Number(request.headers.get("Content-Length") || 0);
    if (length > 5000) return reply({ ok: false, error: "Pedido demasiado grande." }, 413, headers);
    const raw = await request.text();
    if (raw.length > 5000) return reply({ ok: false, error: "Pedido demasiado grande." }, 413, headers);

    let body: Record<string, unknown>;
    try { body = JSON.parse(raw); }
    catch { return reply({ ok: false, error: "Pedido inválido." }, 400, headers); }

    const userId = String(body.userId || "");
    const email = String(body.email || "").trim().toLowerCase();
    const nonce = String(body.nonce || "");
    if (!uuidPattern.test(userId) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !noncePattern.test(nonce)) {
      return reply({ ok: false, error: "Dados de confirmação inválidos." }, 400, headers);
    }

    const admin = adminClient();
    const { data, error } = await admin.auth.admin.getUserById(userId);
    if (error || !data?.user) {
      return reply({ ok: false, error: "Não foi possível confirmar a conta de teste." }, 404, headers);
    }

    const user = data.user;
    if (String(user.email || "").trim().toLowerCase() !== email) {
      return reply({ ok: false, error: "A conta não corresponde ao email indicado." }, 403, headers);
    }

    const appMetadata = user.app_metadata || {};
    const existingEnvironment = String(appMetadata.luza_environment || "");
    if (existingEnvironment === "preview") {
      return reply({ ok: true, environment: "preview" }, 200, headers);
    }
    if (existingEnvironment && existingEnvironment !== "preview") {
      return reply({ ok: false, error: "Esta conta já pertence a outro ambiente." }, 403, headers);
    }

    const userMetadata = user.user_metadata || {};
    if (String(userMetadata.luza_preview_claim_nonce || "") !== nonce) {
      return reply({ ok: false, error: "A confirmação desta conta de teste expirou ou não é válida." }, 403, headers);
    }

    const createdAt = Date.parse(String(user.created_at || ""));
    const ageMs = Date.now() - createdAt;
    if (!Number.isFinite(createdAt) || ageMs < -60000 || ageMs > 48 * 60 * 60 * 1000) {
      return reply({ ok: false, error: "A janela de confirmação da conta de teste expirou. Cria uma nova conta no Preview." }, 403, headers);
    }

    // A autorização é escrita somente em app_metadata pelo Admin API.
    // user_metadata é editável pelo utilizador e serve apenas para transportar o nonce.
    const cleanUserMetadata = { ...userMetadata };
    delete cleanUserMetadata.luza_preview_claim_nonce;
    const { error: updateError } = await admin.auth.admin.updateUserById(userId, {
      app_metadata: { ...appMetadata, luza_environment: "preview" },
      user_metadata: cleanUserMetadata,
    });
    if (updateError) {
      console.error("Preview claim update failed:", updateError.message);
      return reply({ ok: false, error: "Não foi possível activar o ambiente de testes para esta conta." }, 503, headers);
    }

    return reply({ ok: true, environment: "preview" }, 200, headers);
  } catch (error) {
    console.error("Preview claim error:", error instanceof Error ? error.message : "unknown");
    return reply({ ok: false, error: "Não foi possível confirmar o ambiente desta conta." }, 503, headers);
  }
});
