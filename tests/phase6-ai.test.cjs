const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");

const app = fs.readFileSync("app.js", "utf8");
const html = fs.readFileSync("index.html", "utf8");
const aiComponent = fs.readFileSync("src/features/ai/ai-chat-page.tsx", "utf8");
const aiMarkup = html + "\n" + aiComponent;
const worker = fs.readFileSync("workers/ai-api.js", "utf8");
const fase8 = fs.readFileSync("fase8.js", "utf8");
const workflow = fs.readFileSync(".github/workflows/phase2-security.yml", "utf8");

function extractFunction(source, startMarker, endMarker) {
  const start = source.indexOf(startMarker);
  assert.notEqual(start, -1, "Função em falta: " + startMarker);
  const end = source.indexOf(endMarker, start);
  assert.notEqual(end, -1, "Fim da função não encontrado: " + endMarker);
  return source.slice(start, end);
}

// 1. As duas experiências são separadas e têm os seus próprios compositores, mensagens e anexos.
for (const id of [
  "aiMessages", "aiComposer", "aiPlusBtn", "aiAttachmentTray",
  "projectAiMessages", "projectAiComposer", "projectAiPlusBtn", "projectAiAttachmentTray",
  "aiProjectPickerModal", "aiPermissionsModal"
]) {
  assert.ok(
    aiMarkup.includes('id="' + id + '"') || aiComponent.includes('"' + id + '"'),
    "Interface de IA incompleta: " + id
  );
}
assert.match(aiComponent, /data-ai-scope=\{scopeName\}/);
assert.match(aiComponent, /"data-project-ai-attach": "photo"/);
assert.match(aiComponent, /"data-project-ai-attach": "file"/);
assert.match(aiComponent, /data-ai-attach="project"/);
assert.match(app, /window\.luzaAiRebind=function/);

// 2. A IA principal envia IDs escolhidos separadamente dos metadados/lista geral.
assert.match(app, /selectedProjectIds:scope==="global"/);
assert.match(app, /conversation\.projectIds/);
assert.match(app, /function aiBuildProjectContext/);
assert.match(app, /if\(permissions\.allProjects\)targets=projects\.slice\(0,100\)/);

// 3. Teste executável de filtragem no Worker: um projecto anexado pode enviar código
// apenas com readFiles e sem conceder acesso global; outros projectos não enviam ficheiros.
const safeTextSource = extractFunction(worker, "function safeText(value,max){", "function safeFilePath(value){");
const safeFilePathSource = extractFunction(worker, "function safeFilePath(value){", "function cleanProjects(");
const cleanProjectsSource = extractFunction(worker, "function cleanProjects(", "function cleanHistory(");
const cleanProjects = vm.runInNewContext(
  safeTextSource + "\n" + safeFilePathSource + "\n" + cleanProjectsSource + "\ncleanProjects",
  {Set}
);
const projects = [
  {id:"project-a",name:"Projecto A",files:[{path:"src/index.js",content:"console.log('A')"}]},
  {id:"project-b",name:"Projecto B",files:[{path:"src/index.js",content:"console.log('B')"}]}
];
const selectedOnly = cleanProjects(
  projects, "global", "",
  {projectList:false,allProjects:false,readFiles:true,otherProjectsReadFiles:false},
  new Set(["project-a"])
);
assert.equal(selectedOnly.length, 1, "Sem permissão para listar, só o projecto anexado pode aparecer.");
assert.equal(selectedOnly[0].id, "project-a");
assert.equal(selectedOnly[0].files[0].content, "console.log('A')");

const listOnly = cleanProjects(
  projects, "global", "",
  {projectList:true,allProjects:false,readFiles:true,otherProjectsReadFiles:false},
  new Set(["project-a"])
);
assert.equal(listOnly.length, 2, "A permissão de lista pode expor metadados dos projectos.");
assert.equal(listOnly.find(x=>x.id==="project-a").files.length, 1);
assert.equal(listOnly.find(x=>x.id==="project-b").files.length, 0,
  "O código de projectos não escolhidos não pode entrar no contexto.");

const allAccess = cleanProjects(
  projects, "global", "",
  {projectList:true,allProjects:true,readFiles:true,otherProjectsReadFiles:false},
  new Set()
);
assert.equal(allAccess.find(x=>x.id==="project-a").files.length, 1);
assert.equal(allAccess.find(x=>x.id==="project-b").files.length, 1);

const noRead = cleanProjects(
  projects, "global", "",
  {projectList:true,allProjects:true,readFiles:false,otherProjectsReadFiles:false},
  new Set()
);
assert.equal(noRead.every(x=>x.files.length===0), true,
  "Conceder acesso global sem leitura de ficheiros não deve enviar código.");

// 4. IDs anexados também passam pela verificação de propriedade do utilizador.
assert.match(worker, /requestedSelectedIds/);
assert.match(worker, /requestedSelectedIds/);
assert.match(worker, /verifiedSelectedIds/);
assert.match(worker, /verifyOwnedProjectIds\(auth,env,uniqueIds\)/);
assert.match(worker, /cleanProjects\(verifiedProjects,scope,projectId,permissions,verifiedSelectedIds\)/);

// 5. Ferramentas de branch/commit têm guardas funcionais e pedem confirmação em vez de executar.
assert.match(worker, /const isProjectScope=context\.scope==="project"/);
assert.match(worker, /if\(!isProjectScope\|\|!isCurrentProject\|\|!context\.permissions\.branches\)/);
assert.match(worker, /if\(!isProjectScope\|\|!isCurrentProject\|\|!context\.permissions\.commits\)/);
const toolSource = extractFunction(worker, "async function executeAIPluginTool(call,context){", "async function handlePluginExecute(");
const executeAIPluginTool = vm.runInNewContext(
  toolSource + "\nexecuteAIPluginTool",
  {
    safeText: value => String(value ?? "").slice(0, 1000),
    PLUGIN_PREVIEW_PROVIDERS: ["cloudflare","netlify","vercel"],
    crypto: {randomUUID: () => "00000000-0000-4000-8000-000000000001"},
    fetch: async () => { throw new Error("Não era esperado acesso externo neste teste."); },
    AbortSignal
  }
);

(async () => {
  const context = {
    scope:"project", projectId:"project-a",
    permissions:{branches:true,commits:true,deploy:false,database:false,otherProjectsRead:false},
    projects:[{id:"project-a",name:"Projecto A"}],
    auth:{token:"test-token"}, pendingActions:[]
  };
  const branchResult = await executeAIPluginTool({
    function:{name:"request_project_branch",arguments:JSON.stringify({branchName:"feature-test"})}
  }, context);
  assert.equal(branchResult.ok, true);
  assert.equal(branchResult.pendingConfirmation, true);
  assert.equal(context.pendingActions[0].type, "create_branch");

  const commitResult = await executeAIPluginTool({
    function:{name:"request_project_commit",arguments:JSON.stringify({message:"Ajustar funcionalidade"})}
  }, context);
  assert.equal(commitResult.ok, true);
  assert.equal(commitResult.pendingConfirmation, true);
  assert.equal(context.pendingActions[1].type, "create_commit");

  const denied = await executeAIPluginTool({
    function:{name:"request_project_branch",arguments:JSON.stringify({branchName:"feature-denied"})}
  }, {...context,scope:"global",pendingActions:[]});
  assert.equal(denied.ok, false, "A IA principal não pode criar branches com permissões de projecto.");

  // 6. A aplicação de código só substitui o ficheiro que está aberto no editor.
  const apply = extractFunction(app, "async function aiApplyCodeBlock(messageId,index){", "function aiOpenPermissions(scope){");
  assert.match(apply, /String\(activeFileId\)/);
  assert.doesNotMatch(apply, /if\(hinted\)target=/);
  assert.match(apply, /repoSaveWorkingTree/);
  assert.match(apply, /target\.content=originalContent/);
  assert.match(apply, /if\(synced===false\)/);
  assert.match(apply, /O commit não foi criado/);
  assert.match(apply, /confirm\(/);
  assert.match(apply, /repoCreateCommit/);

  // 7. Anexos: tipos suportados, tamanho e quantidade são consistentes com o Worker.
  for (const mime of ["image/png","image/jpeg","image/webp","image/gif"]) assert.ok(app.includes(mime));
  assert.match(app, /queue\.length>=6/);
  assert.match(app, /2\.5\*1024\*1024/);
  assert.match(app, /4\*1024\*1024/);
  assert.ok(worker.includes("dataUrl.match"), "O Worker deve validar o Data URL da imagem.");
  assert.ok(worker.includes("png|jpeg|webp|gif"), "O Worker deve aceitar apenas PNG, JPEG, WebP e GIF.");
  assert.match(worker, /imageBytes\+bytes>4\*1024\*1024/);
  assert.match(worker, /documentChars\+content\.length>50000/);
  assert.match(worker, /body\.attachments\.length>0&&!permissions\.attachments/);

  // 8. Permissões da IA de projecto sincronizam todas as opções activas no Supabase.
  const permissionPayload = extractFunction(app, "function aiCloudPermissionPayload(scope,projectId){", "function aiCloudReadTimestamp(");
  for (const key of ["readFiles","attachments","editFiles","database","deploy","commits","branches"]) {
    assert.match(permissionPayload, new RegExp(key + ":!!permissions\\." + key));
  }
  for (const table of ["ai_permission_settings","ai_conversations","ai_messages"]) {
    assert.ok(app.includes('from("' + table + '")'));
  }
  assert.match(app, /contextProjectIds/);

  // 9. O Worker continua a ler permissões guardadas no Supabase; não confia nas enviadas pelo browser.
  assert.match(worker, /loadAIPermissions\(auth,env,scope,projectId\)/);
  assert.match(worker, /As permissões enviadas pelo navegador nunca são fonte de autorização/);
  assert.doesNotMatch(worker, /body\.permissions\.(allProjects|readFiles|editFiles)/);

  // 10. O workflow executa o contrato específico da Fase 6.
  assert.match(workflow, /tests\/phase6-ai\.test\.cjs/);
  assert.match(fase8, /IA principal/);

  console.log("Fase 6 — dois âmbitos de chat, leitura de projectos anexados, isolamento RLS, anexos, aplicação segura de código, branches/commits e sincronização de permissões — aprovado.");
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
