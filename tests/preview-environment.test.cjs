const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");

const source = fs.readFileSync("supabase-client.js", "utf8");

function boot(hostname, initialUser) {
  let activeUser = initialUser || null;
  let activeSession = activeUser ? { user: activeUser, access_token: "test-access-token" } : null;
  const calls = { createOptions: null, signOut: [], invoked: [] };

  const auth = {
    onAuthStateChange(callback) {
      this.listener = callback;
      return { data: { subscription: { unsubscribe() {} } }, error: null };
    },
    async signInWithPassword() {
      return { data: { user: activeUser, session: activeSession }, error: null };
    },
    async signOut(options) {
      calls.signOut.push(options || {});
      activeSession = null;
      return { error: null };
    },
    async getSession() {
      return { data: { session: activeSession }, error: null };
    },
    async refreshSession() {
      activeSession = activeUser ? { user: activeUser, access_token: "refreshed-token" } : null;
      return { data: { user: activeUser, session: activeSession }, error: null };
    }
  };

  const client = {
    auth,
    functions: {
      async invoke(name, options) {
        calls.invoked.push({ name, body: options.body });
        if (name === "luzacode-preview-claim" && activeUser) {
          activeUser.app_metadata = { ...(activeUser.app_metadata || {}), luza_environment: "preview" };
          if (activeUser.user_metadata) delete activeUser.user_metadata.luza_preview_claim_nonce;
          return { data: { ok: true, environment: "preview" }, error: null };
        }
        return { data: null, error: new Error("unexpected function") };
      }
    }
  };

  const window = {
    location: { hostname },
    supabase: {
      createClient(url, key, options) {
        calls.createOptions = { url, key, options };
        return client;
      }
    }
  };

  vm.runInNewContext(source, { window, console, Map, Promise, Error, URL });
  return { window, client, calls, get user() { return activeUser; } };
}

(async () => {
  const preview = boot("9de37fb0.luzacode-preview.pages.dev", {
    id: "11111111-1111-4111-8111-111111111111",
    email: "preview@example.invalid",
    app_metadata: {},
    user_metadata: { luza_preview_claim_nonce: "a".repeat(64) }
  });
  assert.equal(preview.window.luzaEnvironment, "preview");
  assert.equal(preview.calls.createOptions.options.auth.storageKey, "luzacode.supabase.auth.preview.v1");
  const claimed = await preview.client.auth.signInWithPassword({});
  assert.equal(claimed.error, null, "A conta nova com nonce deve ser marcada como Preview.");
  assert.equal(preview.user.app_metadata.luza_environment, "preview");
  assert.equal(preview.calls.invoked.length, 1);
  assert.equal(preview.calls.invoked[0].name, "luzacode-preview-claim");
  assert.equal(preview.calls.signOut.length, 0);

  const productionOnPreview = boot("9de37fb0.luzacode-preview.pages.dev", {
    id: "22222222-2222-4222-8222-222222222222",
    email: "production@example.invalid",
    app_metadata: {},
    user_metadata: {}
  });
  const rejectedProduction = await productionOnPreview.client.auth.signInWithPassword({});
  assert.equal(rejectedProduction.error.code, "luzacode_environment_mismatch");
  assert.equal(productionOnPreview.calls.signOut.length, 1);

  const previewOnProduction = boot("luzacode-preview.pages.dev", {
    id: "33333333-3333-4333-8333-333333333333",
    email: "preview@example.invalid",
    app_metadata: { luza_environment: "preview" },
    user_metadata: {}
  });
  assert.equal(previewOnProduction.window.luzaEnvironment, "production");
  assert.equal(previewOnProduction.calls.createOptions.options.auth.storageKey, "luzacode.supabase.auth.production.v1");
  const rejectedPreview = await previewOnProduction.client.auth.signInWithPassword({});
  assert.equal(rejectedPreview.error.code, "luzacode_environment_mismatch");
  assert.equal(previewOnProduction.calls.signOut.length, 1);

  const legacyProduction = boot("luzacode-preview.pages.dev", {
    id: "44444444-4444-4444-8444-444444444444",
    email: "legacy@example.invalid",
    app_metadata: {},
    user_metadata: {}
  });
  assert.equal((await legacyProduction.client.auth.signInWithPassword({})).error, null);
  assert.equal(legacyProduction.calls.signOut.length, 0);

  console.log("Isolamento de contas Preview/produção: todos os testes passaram.");
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
