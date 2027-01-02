import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const app=await readFile("app.js","utf8");
const phase8=await readFile("fase8.js","utf8");
const worker=await readFile("workers/ai-api.js","utf8");
const html=await readFile("index.html","utf8");
const component=await readFile("src/features/ai/ai-chat-page.tsx","utf8");
function extract(source,start,end){
  const a=source.indexOf(start);assert.ok(a>=0,"Função ausente: "+start);
  const b=source.indexOf(end,a+start.length);assert.ok(b>a,"Fim da função ausente: "+end);
  return source.slice(a,b);
}

// Server permission normalization, including fail-closed defaults.
const normalize=vm.runInNewContext(extract(worker,"function normalizeStoredAIPermissions(","async function supabaseRestRows(")+"\nnormalizeStoredAIPermissions");
const defaults=normalize({},"global");
assert.equal(defaults.createProjects,true);
assert.equal(normalize({createProjects:true},"global").createProjects,true);
assert.equal(normalize({"projects.create":true},"global").createProjects,true);
assert.equal(normalize({createProjects:true},"project").createProjects,false);
assert.equal(normalize({createProjects:false},"global").createProjects,true);
assert.equal(normalize({},"project").createProjects,false);
assert.equal(defaults.allProjects,false);
assert.equal(defaults.readFiles,false);
assert.equal(normalize({createProjects:true},"project").createProjects,false);
const metadataPermission=normalize({otherProjectsRead:true},"project");
assert.equal(metadataPermission.otherProjectsRead,true);
assert.equal(metadataPermission.otherProjectsReadFiles,false);
const filePermission=normalize({otherProjectsReadFiles:true},"project");
assert.equal(filePermission.otherProjectsRead,true);
assert.equal(filePermission.otherProjectsReadFiles,true);

// Client-side: all-projects access must not imply code/file reading.
const clientPermissions=vm.runInNewContext(
  extract(app,"function aiGetPermissions(","function aiEnsureConversation(")+"\naiGetPermissions",
  {
    aiLoadAccountState:()=>true,
    aiDefaultPermissions:()=>({projectList:false,allProjects:false,readFiles:false,attachments:false,createProjects:false}),
    aiPermissionStore:{global:{allProjects:true,readFiles:false,createProjects:false},projects:{}},
    activeProjectWorkspaceId:"project-current"
  }
);
const allProjectClient=clientPermissions("global");
assert.equal(allProjectClient.projectList,true);
assert.equal(allProjectClient.createProjects,true,"A criação de projectos deve estar sempre activa na IA principal.");
assert.equal(clientPermissions("project").createProjects,false,"A IA de projecto não deve receber a capacidade de criar novos projectos.");
assert.equal(allProjectClient.readFiles,false,
  "A permissão para ver todos os projectos não pode activar automaticamente a leitura do código.");

// Server-side project filtering: cross-project content is only present with explicit file-read permission.
const safeText=extract(worker,"function safeText(value,max){","function normalizeStoredAIPermissions(");
const safePath=extract(worker,"function safeFilePath(value){","function cleanProjects(");
const clean=vm.runInNewContext(safeText+"\n"+safePath+"\n"+extract(worker,"function cleanProjects(","function cleanHistory(")+"\ncleanProjects",{Set});
const projects=[
  {id:"current",name:"Actual",files:[{path:"src/a.js",content:"current"}]},
  {id:"other",name:"Outro",description:"Projecto de consulta",files:[{path:"src/b.js",content:"other-code"}]}
];
const metadataOnly=clean(projects,"project","current",{readFiles:true,otherProjectsRead:true,otherProjectsReadFiles:false},new Set());
assert.equal(metadataOnly.length,2);
assert.deepEqual(Array.from(metadataOnly[1].files),[]);
const crossFiles=clean(projects,"project","current",{readFiles:false,otherProjectsRead:true,otherProjectsReadFiles:true},new Set());
assert.equal(crossFiles[1].files[0].content,"other-code");
const noCross=clean(projects,"project","current",{readFiles:true,otherProjectsRead:false,otherProjectsReadFiles:false},new Set());
assert.equal(noCross.length,1);

// Access to all projects does not implicitly grant code reading.
const globalMetadata=clean(projects,"global","",{allProjects:true,projectList:true,readFiles:false},new Set());
assert.equal(globalMetadata.length,2);
assert.equal(globalMetadata.every(item=>item.files.length===0),true);
const globalCode=clean(projects,"global","",{allProjects:true,projectList:true,readFiles:true},new Set());
assert.equal(globalCode.every(item=>item.files.length===1),true);

// The project builder is available only in the global AI and remains pending until confirmation.
const toolList=vm.runInNewContext(extract(worker,"function aiPluginTools(","async function readProjectIntegrations(")+"\naiPluginTools",
  {PLUGIN_PREVIEW_PROVIDERS:["cloudflare","netlify","vercel"]});
assert.ok(toolList("global",{createProjects:true}).some(x=>x.function.name==="prepare_project_build"));
assert.equal(toolList("project",{createProjects:true}).some(x=>x.function.name==="prepare_project_build"),false);
assert.ok(toolList("project",{readFiles:true,editFiles:true}).some(x=>x.function.name==="request_project_file_changes"));
const execute=vm.runInNewContext(extract(worker,"async function executeAIPluginTool(","async function handlePluginExecute(")+"\nexecuteAIPluginTool",{
  safeText:(v,n)=>String(v??"").replace(/\\u0000/g,"").slice(0,n),
  safeFilePath:value=>{const path=String(value||"").replace(/\\\\/g,"/");return !!path&&!path.startsWith("/")&&!path.split("/").includes("..")&&!path.toLowerCase().split("/").some(part=>[".git","node_modules",".env","credentials","credential","secrets","secret"].includes(part)||part.startsWith(".env."));},
  PLUGIN_PREVIEW_PROVIDERS:["cloudflare","netlify","vercel"],
  crypto:{randomUUID:()=>"00000000-0000-4000-8000-000000000001"},
  fetch:async()=>{throw new Error("Unexpected network call");},AbortSignal,
  readProjectIntegrations:async()=>({database:[],deploy:[]})
});
const pending=[];
const proposal=await execute({function:{name:"prepare_project_build",arguments:JSON.stringify({
  projectName:"Meu projecto",description:"Aplicação de demonstração",projectType:"website",
  framework:"HTML + CSS + JavaScript",entryFile:"index.html",
  files:[{path:"index.html",content:"<html><body>Demo</body></html>"}]
})}},{scope:"global",permissions:{createProjects:true},pendingActions:pending,projects:[]});
assert.equal(proposal.ok,true);
assert.equal(proposal.pendingConfirmation,true);
assert.equal(pending[0].type,"create_project");
assert.equal(pending[0].files.length,1);
assert.equal(pending[0].status,"awaiting_confirmation");
assert.equal((await execute({function:{name:"prepare_project_build",arguments:JSON.stringify({
  projectName:"Outro",description:"",projectType:"website",framework:"HTML + CSS + JavaScript",
  entryFile:"index.html",files:[{path:"index.html",content:"<html></html>"}]
})}},{scope:"project",permissions:{createProjects:true},pendingActions:[],projects:[]})).ok,false);

// Other-project context may only be read. Integration, deploy, branch and commit actions are rejected.
const otherContext={scope:"project",projectId:"current",
  permissions:{otherProjectsRead:true,otherProjectsReadFiles:true,database:true,deploy:true,commits:true,branches:true},
  projects:[{id:"current",name:"Actual"},{id:"other",name:"Outro"}],auth:{token:"test"},pendingActions:[]};
for(const [name,args] of [
  ["list_project_integrations",{projectId:"other"}],
  ["request_project_preview_deploy",{projectId:"other",provider:"cloudflare"}],
  ["request_project_branch",{projectId:"other",branchName:"feature-cross"}],
  ["request_project_commit",{projectId:"other",message:"Commit cross"}]
]){
  const result=await execute({function:{name,arguments:JSON.stringify(args)}},otherContext);
  assert.equal(result.ok,false,"A IA de projecto não pode executar "+name+" noutro projecto.");
}

// The UI exposes permissions, confirmation cards and a real RLS-filtered activity history.
for(const id of ["aiPermissionCreateProjects","aiPermissionOtherProjectsRead","aiPermissionOtherProjectsReadFiles","aiActivityModal","aiActivityList"])
  assert.ok(html.includes('id="'+id+'"'),"Elemento em falta: "+id);
assert.match(phase8,/data-ai-create-project/);
assert.match(phase8,/projectWizardState\.aiActionId/);
assert.match(phase8,/event\.detail\?\.aiActionId/);
assert.match(phase8,/luzacode:project-created/);
assert.match(app,/permissions\.otherProjectsRead/);
assert.match(app,/window\.luzaRecordAIActivity/);
assert.match(app,/ai_activity_log/);
assert.match(app,/\.eq\("owner_id",uid\)/);
assert.match(component,/data-ai-open-activity=\{scope\}/);
assert.match(worker,/prepare_project_build/);
assert.match(worker,/request_project_file_changes/);
assert.match(worker,/só pode preparar Deploy no projecto aberto/);
assert.match(worker,/só está autorizado no projecto actualmente aberto/);

console.log("Sistema das Duas IAs — criação assistida, permissões independentes, leitura cruzada apenas em modo de leitura, histórico e barreiras no Worker: aprovado.");
