const fs = require("node:fs");
const assert = require("node:assert/strict");

const html = fs.readFileSync("index.html", "utf8");
const app = fs.readFileSync("app.js", "utf8");
const css = fs.readFileSync("style.css", "utf8");

function sectionBetween(source, start, end) {
  const from = source.indexOf(start);
  const to = source.indexOf(end, from + start.length);
  assert.notEqual(from, -1, `Não foi encontrado: ${start}`);
  assert.notEqual(to, -1, `Não foi encontrado o fim: ${end}`);
  return source.slice(from, to);
}

const login = sectionBetween(html, '<section id="authLoginView"', '<section id="authSignupView"');
const signup = sectionBetween(html, '<section id="authSignupView"', '<section id="passwordRecoveryPanel"');
const loginForm = sectionBetween(login, '<form id="authForm"', '</form>');
const signupForm = sectionBetween(signup, '<form id="signupForm"', '</form>');

assert.match(login, /id="authGateTitle">Iniciar sessão/);
assert.match(login, /id="showSignupView"[^>]*>Criar conta/);
assert.match(loginForm, /id="authEmail"[^>]*type="email"/);
assert.match(loginForm, /id="authPassword"[^>]*type="password"/);
assert.doesNotMatch(loginForm, /signupDisplayName|signupUsername|signupEmail|signupPassword|signupAuth/);
assert.match(signup, /id="authSignupView" hidden/);
for (const id of ["signupDisplayName", "signupUsername", "signupEmail", "signupPreferredLanguage", "signupPassword", "signupConfirmPassword"]) {
  assert.match(signupForm, new RegExp(`id="${id}"`), `Campo obrigatório ausente: ${id}`);
}
assert.match(signupForm, /id="signupPassword"[^>]*minlength="8"/);
assert.match(signupForm, /id="signupConfirmPassword"[^>]*minlength="8"/);
assert.match(signup, /id="signupPersonalization"/);
assert.match(signup, /Personalização inicial/);
assert.match(signup, /Escolha única/);
assert.match(signup, /name="programmingLevel" value="beginner"/);
assert.match(signup, /id="signupDevelopments"/);
assert.match(signup, /O que pretendes desenvolver\?/);
assert.match(signup, /Múltiplas escolhas/);
for (const name of ["developmentInterests", "knownTechnologies", "learningTechnologies", "learningGoals"]) {
  assert.match(signupForm, new RegExp(`name="${name}" type="checkbox"|type="checkbox" name="${name}"`), `Grupo multi-escolha ausente: ${name}`);
}
assert.match(app, /signInWithPassword/);
assert.match(app, /auth\.signUp/);
assert.match(app, /password\.length<8/);
assert.match(app, /programming_level:/);
assert.match(app, /development_interests:/);
assert.match(app, /known_technologies:/);
assert.match(app, /learning_technologies:/);
assert.match(app, /learning_goals:/);
assert.match(app, /function showAuthLoginView\(/);
assert.match(app, /function showAuthSignupView\(/);
assert.match(app, /showAuthLoginView\(\);\s*\$\("#authNewPassword"\)/);
assert.match(css, /\.auth-layout/);
assert.match(css, /\.auth-check-grid/);

console.log("Fase 3 Auth UI: todos os testes passaram.");
