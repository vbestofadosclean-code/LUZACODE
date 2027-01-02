import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const worker=await readFile("workers/ai-api.js","utf8");
const chatStart=worker.indexOf("async function handleChat(request,env,cors,onProgress){");
assert.ok(chatStart>=0);
const routeAt=worker.indexOf('if(body.scope==="learning"){',chatStart);
const learningCallAt=worker.indexOf("handleLearningChat(auth,env,cors,body,report)",routeAt);
const permissionsAt=worker.indexOf("loadAIPermissions(auth,env,scope,projectId)",chatStart);
assert.ok(routeAt>=0&&learningCallAt>routeAt&&permissionsAt>learningCallAt,
  "O ramo learning tem de sair antes de carregar permissões.");
const handlerStart=worker.indexOf("async function handleLearningChat(auth,env,cors,body,onProgress){");
const handlerEnd=worker.indexOf("\nasync function handleChat(",handlerStart);
assert.ok(handlerStart>=0&&handlerEnd>handlerStart);
const learningHandler=worker.slice(handlerStart,handlerEnd);
for(const forbidden of [
  "loadAIPermissions","verifyOwnedProjectIds","aiBuildProjectContext","aiPluginTools",
  "cleanAttachments","body.projects","body.projectId","body.attachments","selectedProjectIds"
]) assert.equal(learningHandler.includes(forbidden),false,"O Professor IA não deve chamar/ler: "+forbidden);
assert.match(learningHandler,/scope|Professor IA|Professor/);
assert.match(learningHandler,/cleanHistory/);
assert.match(learningHandler,/max_tokens:2500/);
assert.equal(learningHandler.includes("tools:"),false);

const app=await readFile("app.js","utf8");
const manual=await readFile("src/features/manual/manual-page.tsx","utf8");
const ai=await readFile("src/features/ai/ai-chat-page.tsx","utf8");
const main=await readFile("src/main.tsx","utf8");
assert.match(app,/if\(scope==="learning"\)\{[\s\S]*return \{[\s\S]*scope:"learning"/);
assert.match(app,/learningContext:\{/);
assert.match(app,/learning-v1:/);
assert.doesNotMatch(manual,/<AiChatExperience scope=/,"O Professor IA não deve estar embutido no Manual.");
assert.match(main,/mountIsland\("learningAiReactIsland", <AiChatExperience scope="learning" \/>\)/,"O Professor IA deve ser montado na sua página independente.");
assert.ok(manual.includes('window.dispatchEvent(new CustomEvent("luzacode:learning-ai-open"'),"O Manual deve emitir o evento do Professor IA na janela.");
assert.ok(app.includes('window.addEventListener("luzacode:learning-ai-open"'),"A aplicação deve escutar o evento no mesmo alvo em que é emitido.");
assert.equal(app.includes('document.addEventListener("luzacode:learning-ai-open"'),false,"O evento do Professor IA não pode ficar preso a outro alvo.");
assert.match(ai,/learningAiComposer/);
assert.match(ai,/data-ai-scope/);
assert.match(manual,/setLearningAIContext/);
assert.match(main,/scope="learning"/);
assert.match(manual,/setLessonCompleted/);
assert.match(manual,/setProjectMilestoneCompleted/);
process.stdout.write("Professor IA — âmbito dedicado, contexto de lição limitado e sem acesso a projectos, ficheiros, permissões ou plugins: aprovado.\n");
