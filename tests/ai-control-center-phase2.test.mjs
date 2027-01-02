import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read=path=>readFile(path,"utf8");
const [component,css,app,html,phase8,pkg,worker]=await Promise.all([
  read("src/features/ai/ai-chat-page.tsx"),
  read("src/features/ai/ai-chat.css"),
  read("app.js"),
  read("index.html"),
  read("fase8.js"),
  read("package.json"),
  read("workers/ai-api.js")
]);

// The shared control centre is present in all three independent AI experiences.
assert.equal((component.match(/ai-react-v8/g)||[]).length,3);
for(const scope of ["global","project","learning"])assert.ok(component.includes("ai-"+scope+"-shell"));
assert.ok(component.includes("ai-control-center-drawer"));
assert.ok(component.includes("ai-menu-control-grid"));
assert.ok(component.includes("data-ai-open-plugins"));
assert.ok(component.includes("data-ai-open-activity={scope}"));
assert.ok(component.includes("data-ai-open-permissions={scope}"));
assert.ok(component.includes("projectAiHistorySearch"));

// Recent conversations and archive use the same scope-keyed conversation collection.
for(const needle of [
  "function aiHistoryDateLabel(",
  "function aiRenderHistory(scope)",
  'data-history-group="',
  '"Recentes"',
  '"Histórico"',
  "text.includes(search)",
  'const historySearch=scope==="project"',
  "function aiSetMenuOpen(scope,open)"
])assert.ok(app.includes(needle),"Histórico/menu: elemento em falta: "+needle);

// Permission IDs and data hooks remain wired to existing persistence logic.
for(const id of [
 "aiPermissionsModal","aiPermissionAllProjects","aiPermissionProjectList","aiPermissionReadFiles",
 "aiPermissionCreateProjects","aiPermissionAutoSaveProjects","aiPermissionAttachments","aiPermissionReadFilesProject",
 "aiPermissionOtherProjectsRead","aiPermissionOtherProjectsReadFiles","aiPermissionAttachmentsProject",
 "aiPermissionEditFiles","aiPermissionDatabaseProject","aiPermissionDeployProject","aiPermissionCommits",
 "aiPermissionBranches","aiPermissionDatabase","aiPermissionDeploy"
])assert.ok(html.includes('id="'+id+'"'),"Permissão removida: "+id);
for(const needle of [
 "ai-permission-group-card",'role="switch"',"ai-permission-level",
 ".ai-permission-group-card",".ai-permission-row:has(input:checked)"
])assert.ok((html+css).includes(needle),"Apresentação de permissões em falta: "+needle);

// Activity history remains filtered by owner, scope and current project.
for(const id of ["aiActivityTotal","aiActivitySuccess","aiActivityAttention"])
  assert.ok(html.includes('id="'+id+'"'),"Métrica de actividade em falta: "+id);
for(const needle of [
  '.eq("owner_id",uid)',
  'query=scope==="project"?query.eq("project_id",projectId):query.is("project_id",null)',
  "function aiOpenActivity(scope)",
  "ai-activity-day",
  "ai-activity-item-icon"
])assert.ok(app.includes(needle),"Histórico de actividades: elemento em falta: "+needle);

// Plugin provider IDs and connection handlers are preserved.
for(const id of [
 "aiPluginDatabaseGrid","aiPluginDeployGrid","aiPluginsStatus",
 "aiPluginDatabaseConnected","aiPluginDeployConnected","aiPluginTotalConnected"
])assert.ok(html.includes('id="'+id+'"'),"Área de Plugins em falta: "+id);
for(const needle of [
 "data-ai-plugin-connect=",
 "data-ai-plugin-disconnect=",
 "aiUpdatePluginSummary",
 "ai-plugin-provider-state",
 "ai-plugin-provider-card"
])assert.ok(phase8.includes(needle)||css.includes(needle),"Estado de Plugins em falta: "+needle);

// Operations preserve their execution hooks and expose status + confirmation notices.
for(const needle of [
 "data-ai-create-project","data-ai-confirm-action","data-ai-execute-plugin",
 "ai-action-card","ai-action-notice","ai-action-status"
])assert.ok(phase8.includes(needle),"Operação deixou de estar ligada: "+needle);
for(const needle of [".ai-action-card",".ai-action-confirm",".ai-action-notice"])
 assert.ok(css.includes(needle),"Estilo da operação em falta: "+needle);

// The create-project permission is read by the modal, saved locally and synchronised to Supabase.
assert.match(app,/createProjects:"aiPermissionCreateProjects"/);
assert.match(app,/autoSaveProjects:"aiPermissionAutoSaveProjects"/);
assert.match(app,/autoSaveProjects:false/);
assert.match(html,/id="aiPermissionAutoSaveProjects"/);
assert.match(app,/createProjects:true/);
assert.match(app,/input.checked=key==="createProjects"\?scope==="global":!!perms\[key\];input.disabled=key==="createProjects"\|\|/);
assert.match(html,/id="aiPermissionCreateProjects"[^>]*checked disabled/);
assert.match(app,/async function aiSavePermissions\(reset\)/);
const savePermissionsStart=app.indexOf("async function aiSavePermissions(reset){");
const savePermissionsEnd=app.indexOf("\nfunction ",savePermissionsStart);
const savePermissions=app.slice(savePermissionsStart,savePermissionsEnd>savePermissionsStart?savePermissionsEnd:savePermissionsStart+5000);
assert.ok(savePermissions.includes("await aiCloudSyncQueue.catch(()=>false)"));
assert.ok(savePermissions.includes("await aiCloudSavePermission(uid,scope,projectId,aiCloudPermissionPayload(scope,projectId))"));
assert.equal(savePermissions.includes("aiFlushCloudState"),false);
assert.ok(app.includes("if(!saved?.id)throw new Error("));
assert.ok(app.includes("Object.entries(permissions||{}).some"));
assert.match(app,/createProjects:true,autoSaveProjects:permissions\\.autoSaveProjects===true,editFiles:false/);
assert.match(worker,/createProjects:scope==="global"/);
assert.doesNotMatch(worker,/context\.permissions\.createProjects!==true/);

// The new regression test is wired into CI.
assert.ok(pkg.includes("tests/dual-ai-system.test.mjs && node tests/ai-control-center-phase2.test.mjs"));
console.log("Fase 2 — centro de controlo, conversas, permissões, Plugins, operações e histórico visual: aprovado.");
