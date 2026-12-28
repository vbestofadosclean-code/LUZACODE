/* LUZACODE — cliente público Supabase.
 * Este ficheiro contém apenas a chave publishable, concebida para aplicações cliente.
 * Nunca colocar service_role/secret keys no navegador.
 */
(function () {
  "use strict";
  const SUPABASE_URL = "https://axamxkavspcyxdjfqgsb.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_ppGEE2k6Vovl0JObhF9Sqw_0wCNURVN";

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
