import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.49.8";
import { createRemoteJWKSet, jwtVerify } from "npm:jose@5.9.6";

const FIREBASE_PROJECT_ID = "luzacode-5ed59";
const FIREBASE_ISSUER = "https://securetoken.google.com/" + FIREBASE_PROJECT_ID;
const FIREBASE_JWKS = createRemoteJWKSet(
  new URL("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com"),
);
const ALLOWED_COLLECTIONS = new Set([
  "projects", "course_progress", "challenge_progress", "repositories",
  "repository", "branches", "commits", "files", "folders",
]);

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, x-client-info, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json; charset=utf-8",
};

function reply(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: corsHeaders });
}

function cleanId(value: unknown, label: string): string {
  const id = String(value ?? "");
  if (!id || id.length > 256 || id.includes("/") || id === "." || id === "..") {
    throw new Error("Identificador inválido: " + label);
  }
  return id;
}

function validatePath(collection: unknown, parentPath: unknown) {
  const name = String(collection ?? "");
  const parent = String(parentPath ?? "");
  if (!ALLOWED_COLLECTIONS.has(name)) throw new Error("Colecção não permitida.");
  if (parent.length > 1024) throw new Error("Caminho demasiado longo.");
  const parts = parent ? parent.split("/") : [];
  if (parts.some((part) => !part || part === "." || part === ".." || part.length > 256)) {
    throw new Error("Caminho de documento inválido.");
  }
  const isProjectRepo = parts.length === 2 && parts[0] === "projects";
  const isLegacyRepo = parts.length === 2 && parts[0] === "repositories";
  const isNestedProjectRepo = parts.length === 4 &&
    parts[0] === "projects" && parts[2] === "repository";
  const isNestedLegacyBranch = parts.length === 4 &&
    parts[0] === "repositories" && ["branches", "commits"].includes(parts[2]);
  const isNestedProjectBranch = parts.length === 6 &&
    parts[0] === "projects" && parts[2] === "repository" &&
    ["branches", "commits"].includes(parts[4]);
  const rootOnly = ["projects", "course_progress", "challenge_progress", "repositories"].includes(name);
  const valid =
    (rootOnly && parts.length === 0) ||
    (name === "repository" && isProjectRepo) ||
    (["branches", "commits"].includes(name) && (isLegacyRepo || isNestedProjectRepo)) ||
    (["files", "folders"].includes(name) &&
      (isNestedLegacyBranch || isNestedProjectBranch));
  if (!valid) throw new Error("Caminho de armazenamento não permitido.");
  return { collection_name: name, parent_path: parent };
}

function jsonData(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error("O documento deve ser um objecto JSON.");
  }
  const encoded = JSON.stringify(value);
  if (new TextEncoder().encode(encoded).byteLength > 900 * 1024) {
    throw new Error("Documento excede o limite de 900 KiB.");
  }
  return JSON.parse(encoded);
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return reply({ error: "Método não permitido." }, 405);

  try {
    const auth = req.headers.get("Authorization") || "";
    const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
    if (!token) return reply({ error: "Sessão não autenticada." }, 401);

    const verified = await jwtVerify(token, FIREBASE_JWKS, {
      issuer: FIREBASE_ISSUER,
      audience: FIREBASE_PROJECT_ID,
      algorithms: ["RS256"],
    });
    const uid = String(verified.payload.sub || "");
    if (!uid || uid.length > 256) return reply({ error: "Token sem UID válido." }, 401);

    const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    if (!supabaseUrl || !serviceKey) {
      return reply({ error: "Configuração interna do serviço incompleta." }, 503);
    }
    const db = createClient(supabaseUrl, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const body = await req.json();
    const action = String(body?.action || "");

    const upsertRows = async (items: Array<Record<string, unknown>>) => {
      const rows = items.map((item) => {
        const path = validatePath(item.collection, item.parent_path);
        return {
          owner_uid: uid,
          ...path,
          document_id: cleanId(item.id, "documento"),
          data: jsonData(item.data),
          updated_at: new Date().toISOString(),
        };
      });
      if (rows.length) {
        const { error } = await db.from("luzacode_records").upsert(rows, {
          onConflict: "owner_uid,collection_name,parent_path,document_id",
        });
        if (error) throw error;
      }
      return rows.length;
    };

    if (action === "migration_status") {
      const { data, error } = await db.from("luzacode_migration_state")
        .select("status,total_items,migrated_items,completed_at")
        .eq("owner_uid", uid).maybeSingle();
      if (error) throw error;
      return reply({ state: data || null });
    }

    if (action === "migration_start") {
      const total = Math.max(0, Math.min(1000000, Number(body.total_items) || 0));
      // A previous incomplete transfer is only staging data because this account
      // continues to use Firebase until migration_finish succeeds.
      const { error: clearError } = await db.from("luzacode_records")
        .delete().eq("owner_uid", uid);
      if (clearError) throw clearError;
      const { error } = await db.from("luzacode_migration_state").upsert({
        owner_uid: uid, status: "in_progress", total_items: total,
        migrated_items: 0, updated_at: new Date().toISOString(), completed_at: null,
      }, { onConflict: "owner_uid" });
      if (error) throw error;
      return reply({ ok: true });
    }

    if (action === "migration_import") {
      const items = Array.isArray(body.items) ? body.items : [];
      if (items.length > 40) return reply({ error: "Lote de migração demasiado grande." }, 413);
      const migrated = await upsertRows(items);
      const { error } = await db.from("luzacode_migration_state").update({
        migrated_items: Number(body.migrated_total) || migrated,
        updated_at: new Date().toISOString(),
      }).eq("owner_uid", uid);
      if (error) throw error;
      return reply({ ok: true, imported: migrated });
    }

    if (action === "migration_finish") {
      const expected = Math.max(0, Number(body.expected_items) || 0);
      const { count, error: countError } = await db.from("luzacode_records")
        .select("document_id", { count: "exact", head: true }).eq("owner_uid", uid);
      if (countError) throw countError;
      if ((count || 0) !== expected) {
        return reply({ ok: false, expected, actual: count || 0, error: "A verificação da migração não corresponde." }, 409);
      }
      const { error } = await db.from("luzacode_migration_state").upsert({
        owner_uid: uid, status: "completed", total_items: expected,
        migrated_items: expected, completed_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }, { onConflict: "owner_uid" });
      if (error) throw error;
      return reply({ ok: true, count: count || 0 });
    }

    if (action === "list") {
      const path = validatePath(body.collection, body.parent_path);
      const { data, error } = await db.from("luzacode_records")
        .select("document_id,data")
        .eq("owner_uid", uid).eq("collection_name", path.collection_name)
        .eq("parent_path", path.parent_path).limit(Math.min(2000, Math.max(1, Number(body.limit) || 2000)));
      if (error) throw error;
      let rows = data || [];
      const field = String(body.order_by || "");
      if (field) {
        const direction = body.order_direction === "asc" ? 1 : -1;
        rows = [...rows].sort((a, b) => {
          const av = (a.data || {})[field], bv = (b.data || {})[field];
          if (av == null && bv == null) return 0;
          if (av == null) return 1;
          if (bv == null) return -1;
          return av < bv ? -direction : av > bv ? direction : 0;
        });
      }
      if (body.limit) rows = rows.slice(0, Math.max(1, Number(body.limit) || rows.length));
      return reply({ docs: rows.map((row) => ({ id: row.document_id, data: row.data })) });
    }

    if (action === "get" || action === "upsert" || action === "delete") {
      const path = validatePath(body.collection, body.parent_path);
      const id = cleanId(body.id, "documento");
      if (action === "get") {
        const { data, error } = await db.from("luzacode_records").select("data")
          .eq("owner_uid", uid).eq("collection_name", path.collection_name)
          .eq("parent_path", path.parent_path).eq("document_id", id).maybeSingle();
        if (error) throw error;
        return reply({ exists: !!data, data: data?.data ?? null });
      }
      if (action === "delete") {
        const { error } = await db.from("luzacode_records").delete()
          .eq("owner_uid", uid).eq("collection_name", path.collection_name)
          .eq("parent_path", path.parent_path).eq("document_id", id);
        if (error) throw error;
        return reply({ ok: true });
      }
      let nextData = jsonData(body.data);
      if (body.merge === true) {
        const { data: existing, error } = await db.from("luzacode_records").select("data")
          .eq("owner_uid", uid).eq("collection_name", path.collection_name)
          .eq("parent_path", path.parent_path).eq("document_id", id).maybeSingle();
        if (error) throw error;
        if (existing?.data && typeof existing.data === "object" && !Array.isArray(existing.data)) {
          nextData = { ...existing.data, ...nextData };
        }
      }
      const n = await upsertRows([{ collection: path.collection_name, parent_path: path.parent_path, id, data: nextData }]);
      return reply({ ok: true, count: n });
    }

    if (action === "batch") {
      const operations = Array.isArray(body.operations) ? body.operations : [];
      if (operations.length > 100) return reply({ error: "Lote demasiado grande." }, 413);
      for (const op of operations) {
        if (op.op === "delete") {
          const path = validatePath(op.collection, op.parent_path);
          const id = cleanId(op.id, "documento");
          const { error } = await db.from("luzacode_records").delete()
            .eq("owner_uid", uid).eq("collection_name", path.collection_name)
            .eq("parent_path", path.parent_path).eq("document_id", id);
          if (error) throw error;
        } else if (op.op === "set") {
          const path = validatePath(op.collection, op.parent_path);
          const id = cleanId(op.id, "documento");
          let data = jsonData(op.data);
          if (op.merge === true) {
            const { data: existing, error } = await db.from("luzacode_records").select("data")
              .eq("owner_uid", uid).eq("collection_name", path.collection_name)
              .eq("parent_path", path.parent_path).eq("document_id", id).maybeSingle();
            if (error) throw error;
            if (existing?.data && typeof existing.data === "object" && !Array.isArray(existing.data)) {
              data = { ...existing.data, ...data };
            }
          }
          await upsertRows([{ collection: path.collection_name, parent_path: path.parent_path, id, data }]);
        } else {
          throw new Error("Operação de lote inválida.");
        }
      }
      return reply({ ok: true, count: operations.length });
    }

    return reply({ error: "Acção desconhecida." }, 400);
  } catch (error) {
    console.error("luzacode-data error:", error);
    const message = error instanceof Error ? error.message : "Erro interno.";
    const status = /JWT|token|unauthenticated|Unauthorized/i.test(message) ? 401 : 400;
    return reply({ error: message }, status);
  }
});
