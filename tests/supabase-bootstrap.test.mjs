import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const index = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const primary = index.indexOf('src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0"');
const fallbackGuard = index.indexOf('if (!window.supabase || typeof window.supabase.createClient !== "function")');
const fallback = index.indexOf('src="https://unpkg.com/@supabase/supabase-js@2.121.0"');
const client = index.indexOf('src="supabase-client.js"');

assert.notEqual(primary, -1, "O CDN primário do SDK Supabase deve estar configurado.");
assert.ok(fallbackGuard > primary, "A verificação de fallback deve ocorrer após o CDN primário.");
assert.ok(fallback > fallbackGuard, "O CDN alternativo deve ser carregado quando o global Supabase não existir.");
assert.ok(client > fallback, "supabase-client.js deve executar apenas depois da tentativa de fallback.");
assert.ok(index.includes("document.write("), "O fallback deve ser injectado antes de inicializar o cliente.");
assert.ok(index.includes("'</scr' + 'ipt>'"), "O fallback deve fechar o script injectado de forma segura.");

process.stdout.write("Supabase SDK bootstrap/fallback: OK\n");
