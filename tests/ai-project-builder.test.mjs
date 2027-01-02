import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const read=path=>readFileSync(new URL(path,import.meta.url),"utf8");
const worker=read("../workers/ai-api.js"),app=read("../app.js");
const manual=read("../src/features/manual/manual-page.tsx"),manualCss=read("../src/features/manual/manual.css");
const editor=read("../src/features/editor/editor-page.tsx");
const aiCss=read("../src/features/ai/ai-chat.css"),html=read("../index.html");
function extract(source,start,end){const i=source.indexOf(start),j=i<0?-1:source.indexOf(end,i+start.length);assert.ok(i>=0&&j>i,"Bloco não encontrado: "+start);return source.slice(i,j);}
const toolsFactory=vm.runInNewContext(extract(worker,"function aiPluginTools(scope,permissions){","async function readProjectIntegrations(")+"\naiPluginTools",{PLUGIN_PREVIEW_PROVIDERS:["cloudflare","netlify","vercel"]});
assert.ok(toolsFactory("global",{createProjects:true}).some(x=>x.function.name==="prepare_project_build"));
assert.ok(toolsFactory("global",{createProjects:false}).some(x=>x.function.name==="prepare_project_build"),"A IA principal deve manter a ferramenta de criação mesmo se o registo antigo disser false.");
assert.equal(toolsFactory("project",{createProjects:true}).some(x=>x.function.name==="prepare_project_build"),false);
assert.ok(toolsFactory("project",{readFiles:true,editFiles:true}).some(x=>x.function.name==="request_project_file_changes"));
assert.equal(toolsFactory("project",{readFiles:true,editFiles:false}).some(x=>x.function.name==="request_project_file_changes"),false);
const execute=vm.runInNewContext(extract(worker,"async function executeAIPluginTool(","async function handlePluginExecute(")+"\nexecuteAIPluginTool",{
  safeText:(v,n)=>String(v??"").replace(/\u0000/g,"").slice(0,n),
  safeFilePath:value=>{const path=String(value||"").replace(/\\/g,"/");return !!path&&!path.startsWith("/")&&!path.split("/").includes("..")&&!path.toLowerCase().split("/").some(part=>[".git","node_modules",".env","credentials","credential","secrets","secret"].includes(part)||part.startsWith(".env."));},
  PLUGIN_PREVIEW_PROVIDERS:["cloudflare","netlify","vercel"],
  crypto:{randomUUID:()=>"00000000-0000-4000-8000-000000000001"},fetch:async()=>{throw new Error("Unexpected network call");},AbortSignal,
  readProjectIntegrations:async()=>({database:[],deploy:[]})
});
const files=[
 {path:"index.html",content:'<!doctype html><html lang="pt"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="css/style.css"><title>Demo</title></head><body><main><h1>Olá</h1></main><script src="js/app.js"></script></body></html>'},
 {path:"css/style.css",content:"body{font-family:Arial,sans-serif;margin:0;padding:24px}"},
 {path:"js/app.js",content:'document.querySelector("h1").textContent="Projecto funcional";'}
];
const pending=[];
const built=await execute({function:{name:"prepare_project_build",arguments:JSON.stringify({projectName:"Projecto de demonstração",description:"Projecto web simples",projectType:"website",framework:"HTML + CSS + JavaScript",entryFile:"index.html",files})}},
 {scope:"global",permissions:{createProjects:true},pendingActions:pending,projects:[]});
assert.equal(built.ok,true);assert.equal(built.pendingConfirmation,true);assert.equal(pending[0].type,"create_project");assert.equal(pending[0].files.length,3);assert.equal(pending[0].runtimeReady,true);
const noCreate=await execute({function:{name:"prepare_project_build",arguments:JSON.stringify({projectName:"Sem autorização",description:"",projectType:"website",framework:"HTML + CSS + JavaScript",entryFile:"index.html",files:[files[0]]})}},
 {scope:"global",permissions:{createProjects:false},pendingActions:[],projects:[]});
assert.equal(noCreate.ok,true,"A IA principal deve poder preparar propostas mesmo com createProjects=false em registos antigos.");
assert.equal(noCreate.pendingConfirmation,true);
const projectScopeCreate=await execute({function:{name:"prepare_project_build",arguments:JSON.stringify({projectName:"Fora do âmbito",description:"",projectType:"website",framework:"HTML + CSS + JavaScript",entryFile:"index.html",files:[files[0]]})}},
 {scope:"project",permissions:{createProjects:true},pendingActions:[],projects:[]});
assert.equal(projectScopeCreate.ok,false,"A IA de projecto não pode criar projectos novos.");
const unsafe=await execute({function:{name:"prepare_project_build",arguments:JSON.stringify({projectName:"Inseguro",description:"",projectType:"website",framework:"HTML + CSS + JavaScript",entryFile:"../index.html",files:[{path:"../index.html",content:"x"}]})}},
 {scope:"global",permissions:{createProjects:true},pendingActions:[],projects:[]});
assert.equal(unsafe.ok,false);
const ctx={scope:"project",projectId:"current",permissions:{readFiles:true,editFiles:true,otherProjectsRead:true,otherProjectsReadFiles:true},
 projects:[{id:"current",name:"Projecto actual",files:[{path:"index.html",content:"<h1>Actual</h1>",binary:false}],filesTruncated:false},{id:"other",name:"Outro",files:[{path:"other.html",content:"<h1>Outro</h1>",binary:false}],filesTruncated:false}],pendingActions:[]};
const changes=await execute({function:{name:"request_project_file_changes",arguments:JSON.stringify({operations:[
 {operation:"update",path:"index.html",content:"<h1>Actualizado</h1>"},
 {operation:"create",path:"css/theme.css",content:"body{color:#333}"}
]})}},ctx);
assert.equal(changes.ok,true);assert.equal(changes.pendingConfirmation,true);assert.equal(ctx.pendingActions[0].type,"update_project_files");
assert.equal(ctx.pendingActions[0].projectId,"current");assert.equal(ctx.pendingActions[0].operations.length,2);
assert.equal(ctx.projects[0].files[0].content,"<h1>Actual</h1>");
const cross=await execute({function:{name:"request_project_file_changes",arguments:JSON.stringify({projectId:"other",operations:[{operation:"update",path:"other.html",content:"<h1>X</h1>"}]})}},ctx);
assert.equal(cross.ok,false);
const readOnly=await execute({function:{name:"request_project_file_changes",arguments:JSON.stringify({operations:[{operation:"create",path:"style.css",content:"body{}"}]})}},
 {...ctx,permissions:{readFiles:true,editFiles:false},pendingActions:[]});
assert.equal(readOnly.ok,false);
assert.match(app,/function aiOpenProjectActionReview\(/);
assert.match(app,/function aiConfirmProjectAction\(/);
assert.match(app,/aiLoadProjectDraftFromAction\(action\)/);
assert.match(app,/async function aiStartProjectTest\(/);
assert.match(app,/async function aiHandleProjectTestReturn\(/);
assert.match(app,/async function aiSaveTestedProject\(/);
assert.match(app,/data-ai-save-tested-project/);
assert.match(app,/data-ai-continue-tested-project/);
assert.match(app,/autoSaveProjects/);
assert.match(app,/runCode\(activeFileId\)/);
assert.match(app,/luzacode:ai-project-test-started/);
assert.match(app,/Guardar projecto/);
const draftStart=app.indexOf("async function aiLoadProjectDraftFromAction(action){");
const draftEnd=app.indexOf("\nfunction aiEnsureActionFolder(",draftStart);
const draftBuilder=app.slice(draftStart,draftEnd);
assert.ok(draftStart>=0&&draftEnd>draftStart);
assert.doesNotMatch(draftBuilder,/const saved=await saveProject\(\)/,"O teste do projecto não pode guardar automaticamente antes do regresso à IA.");
assert.match(editor,/luzacode:ai-project-test-return/);
assert.match(editor,/Voltar à IA/);
assert.match(app,/await saveProject\(\)/);
assert.match(app,/repoSaveWorkingTree\(repo\.id,branch,files,folders\)/);
assert.match(app,/const activeBranchReady=permissions\.readFiles&&projectWorkspaceOpen&&projectWorkspaceRepositoryReady/);
assert.match(app,/projectNodePath\(\{folders:sourceFolders\},file\)/);
assert.match(app,/activeRepositoryDetail\.branchName/);
assert.match(app,/projectWorkspaceRepositoryReady/);
assert.match(app,/data-ai-review-project-action/);
assert.match(app,/data-ai-open-created-project/);
assert.match(app,/aiProjectActionModal/);
assert.match(app,/A IA só pode alterar o projecto actualmente aberto/);
assert.match(worker,/adicionar ficheiros novos com operation=create/);
assert.match(worker,/operation:\\"create\\"/);
assert.match(html,/id="aiProjectActionModal"/);
assert.match(aiCss,/ai-project-build-card/);
assert.match(aiCss,/ai-project-action-file-list/);
assert.match(worker,/prepare_project_build/);
assert.match(worker,/Como se vai chamar o projecto/);
assert.match(worker,/operação=|operation=create/);
assert.match(worker,/Testar projecto/);
assert.match(worker,/request_project_file_changes/);
assert.match(worker,/status:"awaiting_confirmation"/);
assert.match(worker,/safeFilePath\(path\)/);
assert.doesNotMatch(worker,/operation:"delete"|enum:\["create","update","delete"\]/);
assert.doesNotMatch(manual,/learning-professor-tab/);
assert.match(manual,/learning-professor-access/);
assert.match(manual,/openLearningAI/);
assert.match(manualCss,/\.learning-professor-access/);
assert.match(html,/id="learning-ai"/);
assert.match(app,/luzacode:learning-ai-open/);
assert.match(app,/aiOpenScope\("learning"\)/);
assert.match(worker,/body\.scope==="learning"/);
console.log("LUZACODE Fase 1 — criação real de projectos, alterações multi-ficheiro com confirmação e acesso ao Professor IA: aprovado.");
