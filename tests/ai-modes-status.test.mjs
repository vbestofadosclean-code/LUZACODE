import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const worker = readFileSync(new URL("../workers/ai-api.js", import.meta.url), "utf8");
const component = readFileSync(new URL("../src/features/ai/ai-chat-page.tsx", import.meta.url), "utf8");
const css = readFileSync(new URL("../src/features/ai/ai-chat.css", import.meta.url), "utf8");
const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

/* The plus menu exposes the requested project tools and three exact mode labels. */
for (const task of ["diagnose", "errors", "convert"]) {
  assert.ok(component.includes('data-ai-task="' + task + '"'), "Ferramenta em falta: " + task);
}
for (const [mode, label] of [
  ["basic", "Modo - Básico"],
  ["normal", "Modo - Normal"],
  ["advanced", "Modo - Avançado"]
]) {
  assert.ok(component.includes('data-ai-mode="' + mode + '"'), "Modo em falta: " + mode);
  assert.ok(component.includes(label), "Etiqueta de modo em falta: " + label);
}

/* Each conversation defaults to Normal; the choice survives the existing cloud conversation sync. */
assert.match(app, /function aiNormalizeMode\(value\)/);
assert.match(app, /aiMode:"normal"/);
assert.match(app, /aiMode:aiNormalizeMode\(conversation\.aiMode\)/);
assert.match(app, /luzacode-ai-mode:/);
assert.match(app, /remoteModeMatch=\/\^luzacode-ai-mode:/);
assert.match(app, /aiSetConversationMode\(scope,value\)/);
assert.match(app, /conversation\.updatedAt=new Date\(\)\.toISOString\(\)/);

/* The project shortcuts become real prompts and do not claim to execute tests or edit files. */
assert.match(app, /function aiRunProjectTask\(kind\)/);
assert.match(app, /Faz um diagnóstico detalhado do projecto actualmente aberto/);
assert.match(app, /Identifica erros e problemas no código do projecto actualmente aberto/);
assert.match(app, /Quero converter código deste projecto para outra linguagem/);
assert.match(app, /Não afirmes que executaste testes ou código se isso não aconteceu/);

/* A single pending status is streamed and completed activity can be revealed or hidden. */
assert.match(app, /function aiSetPendingStatus\(/);
assert.match(app, /activeStatus:/);
assert.match(app, /Accept":"application\/x-ndjson/);
assert.match(app, /function aiReadChatStream\(/);
assert.match(app, /data-ai-show-activity/);
assert.match(app, /data-ai-hide-activity/);
assert.match(app, /Mostrar estados concluídos/);
assert.match(app, /Ocultar estados concluídos/);
assert.match(app, /activityEvents/);
assert.match(app, /aiCloudMessageMetadata[\s\S]*activityEvents/);

/* Worker validates mode as a preference and leaves authorization to the existing server-side checks. */
assert.match(worker, /const aiMode=\["basic","normal","advanced"\]/);
assert.match(worker, /modeSettings\[aiMode\]\.maxTokens/);
assert.match(worker, /MODO BÁSICO/);
assert.match(worker, /MODO NORMAL/);
assert.match(worker, /MODO AVANÇADO/);
assert.match(worker, /loadAIPermissions\(auth,env,scope,projectId\)/);
assert.match(worker, /function handleChatStream\(/);
assert.match(worker, /application\/x-ndjson/);
assert.match(worker, /report\(\{type:"status",label:"A pensar…"/);
assert.match(worker, /report\(\{type:"activity",event:activity\}/);
assert.match(worker, /activityEvents:activityEvents/);
assert.match(worker, /executeAIPluginTool\(call,toolContext\)/);
assert.ok(packageJson.scripts["test:dual-ai"].includes("ai-modes-status.test.mjs"));

assert.match(css, /ai-operation-status/);
assert.match(css, /ai-operation-history/);
assert.match(css, /max-height:min\(72dvh,560px\)/);

console.log("LUZACODE AI — modos por conversa, ferramentas do projecto, estados reais em fluxo e histórico recolhível: aprovado.");
