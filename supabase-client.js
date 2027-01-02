/* LUZACODE — cliente público Supabase.
 * Este ficheiro contém apenas a chave publishable, concebida para aplicações cliente.
 * Nunca colocar service_role/secret keys no navegador.
 */
(function () {
  "use strict";
  const SUPABASE_URL = "https://axamxkavspcyxdjfqgsb.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_ppGEE2k6Vovl0JObhF9Sqw_0wCNURVN";

  // O Preview usa a mesma instância Supabase, mas com sessões e contas separadas.
  // O ambiente da conta é confirmado pelo servidor em app_metadata (nunca por user_metadata).
  const hostname = String(window.location && window.location.hostname || "").toLowerCase();
  const pagesProjectHost = "luzacode-preview.pages.dev";
  const isIsolatedPagesPreview =
    hostname !== pagesProjectHost &&
    hostname.endsWith("." + pagesProjectHost);

  const environment = isIsolatedPagesPreview ? "preview" : "production";
  window.luzaPreviewMode = isIsolatedPagesPreview;
  window.luzaEnvironment = environment;
  window.luzaSupabaseError = "";

  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    window.luzaSupabase = null;
    window.luzaSupabaseError = "A biblioteca Supabase não foi carregada.";
    return;
  }

  try {
    const client = window.supabase.createClient(
      SUPABASE_URL,
      SUPABASE_PUBLISHABLE_KEY,
      {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
          flowType: "pkce",
          // Evita que a sessão do Preview seja reutilizada na versão principal (e vice-versa).
          storageKey: environment === "preview"
            ? "luzacode.supabase.auth.preview.v1"
            : "luzacode.supabase.auth.production.v1"
        }
      }
    );

    const auth = client.auth;
    const originalOnAuthStateChange = auth.onAuthStateChange.bind(auth);
    const originalSignInWithPassword = auth.signInWithPassword.bind(auth);
    const originalSignOut = auth.signOut.bind(auth);
    const originalRefreshSession = auth.refreshSession.bind(auth);
    const originalGetSession = auth.getSession.bind(auth);
    const previewClaimsInFlight = new Map();

    function accountEnvironment(user) {
      // app_metadata só pode ser alterado pelo servidor Supabase/Admin.
      return String(user && user.app_metadata && user.app_metadata.luza_environment || "production");
    }

    function accountBelongsHere(user) {
      const expected = environment;
      return !!user && accountEnvironment(user) === expected;
    }

    function previewClaimNonce(user) {
      const nonce = String(user && user.user_metadata && user.user_metadata.luza_preview_claim_nonce || "");
      return /^[a-f0-9]{64}$/i.test(nonce) ? nonce : "";
    }

    async function completePreviewClaim(user) {
      if (!isIsolatedPagesPreview) {
        throw new Error("A marcação de contas de teste só está disponível no Preview.");
      }
      if (!user || !user.id) throw new Error("Não foi possível identificar a conta de teste.");
      if (accountEnvironment(user) === "preview") return true;

      const nonce = previewClaimNonce(user);
      if (!nonce) {
        throw new Error("Esta conta não pertence ao ambiente de testes. Cria uma conta própria no Preview.");
      }

      const key = String(user.id);
      if (previewClaimsInFlight.has(key)) return previewClaimsInFlight.get(key);

      const task = (async () => {
        const result = await client.functions.invoke("luzacode-preview-claim", {
          body: {
            userId: key,
            email: String(user.email || "").trim().toLowerCase(),
            nonce: nonce
          }
        });
        if (result && result.error) throw result.error;
        if (!result || !result.data || result.data.ok !== true || result.data.environment !== "preview") {
          throw new Error("O Supabase não confirmou o isolamento desta conta de Preview.");
        }

        // Se já existir uma sessão (confirmação de email desactivada), renovar o JWT
        // para receber a app_metadata definida pelo servidor.
        const current = await originalGetSession();
        if (current && current.data && current.data.session) {
          const refreshed = await originalRefreshSession();
          if (refreshed && refreshed.error) throw refreshed.error;
          const refreshedUser = refreshed && refreshed.data && refreshed.data.user;
          if (refreshedUser && !accountBelongsHere(refreshedUser)) {
            throw new Error("A sessão ainda não recebeu a marca de ambiente do Preview. Termina a sessão e tenta novamente.");
          }
        }
        return true;
      })();

      previewClaimsInFlight.set(key, task);
      try {
        return await task;
      } finally {
        previewClaimsInFlight.delete(key);
      }
    }

    // No Preview, uma conta existente da produção é recusada. Uma conta recém-criada
    // com nonce pode terminar a marcação pelo endpoint administrativo.
    auth.onAuthStateChange = callback => originalOnAuthStateChange((event, session) => {
      const user = session && session.user;
      if (!user || accountBelongsHere(user)) {
        callback(event, session);
        return;
      }

      if (isIsolatedPagesPreview && previewClaimNonce(user)) {
        // Não bloquear o lock interno do Supabase: a operação é iniciada fora do callback.
        Promise.resolve().then(() => completePreviewClaim(user)).catch(error => {
          console.warn("Não foi possível marcar a conta como Preview:", error);
          return originalSignOut({ scope: "local" });
        });
        return;
      }

      callback("SIGNED_OUT", null);
      Promise.resolve().then(() => originalSignOut({ scope: "local" })).catch(() => {});
    });

    auth.signInWithPassword = async credentials => {
      const result = await originalSignInWithPassword(credentials);
      if (!result || result.error || !result.data || !result.data.user) return result;

      const user = result.data.user;
      if (accountBelongsHere(user)) return result;

      if (isIsolatedPagesPreview && previewClaimNonce(user)) {
        try {
          await completePreviewClaim(user);
          return result;
        } catch (error) {
          await originalSignOut({ scope: "local" }).catch(() => {});
          return { ...result, data: { ...result.data, session: null }, error: error };
        }
      }

      await originalSignOut({ scope: "local" }).catch(() => {});
      const message = isIsolatedPagesPreview
        ? "Esta conta pertence à versão principal. Cria uma conta de teste própria para usar o Preview."
        : "Esta conta pertence ao Preview e não pode iniciar sessão na versão principal.";
      return {
        ...result,
        data: { ...result.data, session: null },
        error: Object.assign(new Error(message), { code: "luzacode_environment_mismatch" })
      };
    };

    window.luzaCompletePreviewClaim = completePreviewClaim;
    window.luzaSupabase = client;
    console.info("LUZACODE: Supabase inicializado no ambiente " + environment + ".");
  } catch (error) {
    console.error("Não foi possível iniciar o cliente Supabase:", error);
    window.luzaSupabase = null;
    window.luzaSupabaseError = "Não foi possível iniciar o serviço de contas.";
  }
})();
