/* LUZACODE — cliente público Supabase.
 * Este ficheiro contém apenas a chave publishable, concebida para aplicações cliente.
 * Nunca colocar service_role/secret keys no navegador.
 */
(function () {
  "use strict";
  const SUPABASE_URL = "https://axamxkavspcyxdjfqgsb.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_ppGEE2k6Vovl0JObhF9Sqw_0wCNURVN";

  // Os previews por branch do Cloudflare Pages nunca devem usar a base de dados real.
  // O domínio raiz do projecto Pages fica reservado ao deployment da branch de produção.
  const hostname = String(window.location && window.location.hostname || "").toLowerCase();
  const pagesProjectHost = "luzacode-preview.pages.dev";
  const isIsolatedPagesPreview =
    hostname !== pagesProjectHost &&
    hostname.endsWith("." + pagesProjectHost);

  window.luzaPreviewMode = isIsolatedPagesPreview;
  window.luzaEnvironment = isIsolatedPagesPreview ? "preview-local" : "production";

  if (isIsolatedPagesPreview) {
    window.luzaSupabase = null;
    window.luzaSupabaseError =
      "Este Preview está isolado para proteger os dados reais. A autenticação e a sincronização na nuvem estão desativadas. Utilize “Continuar sem conta” para testar a interface; os dados ficam apenas neste navegador.";
    console.info("LUZACODE: Preview isolado; Supabase remoto não inicializado.");
    return;
  }

  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    window.luzaSupabase = null;
    window.luzaSupabaseError = "A biblioteca Supabase não foi carregada.";
    return;
  }

  try {
    window.luzaSupabase = window.supabase.createClient(
      SUPABASE_URL,
      SUPABASE_PUBLISHABLE_KEY,
      {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
          flowType: "pkce",
          storageKey: "luzacode.supabase.auth.v1"
        }
      }
    );
    window.luzaSupabaseError = "";
  } catch (error) {
    console.error("Não foi possível iniciar o cliente Supabase:", error);
    window.luzaSupabase = null;
    window.luzaSupabaseError = "Não foi possível iniciar o serviço de contas.";
  }
})();
