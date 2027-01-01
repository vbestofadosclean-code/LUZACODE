import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read=path=>readFile(path,"utf8");
const [component,css,app,html,phase8,pkg]=await Promise.all([
  read("src/features/ai/ai-chat-page.tsx"),
  read("src/features/ai/ai-chat.css"),
  read("app.js"),
  read("index.html"),
  read("fase8.js"),
  read("package.json")
]);

// All three AI scopes keep their existing IDs and receive the new shared menu skin.
for(const scope of ["global","project","learning"])assert.match(component,new RegExp("ai-react-v8[^\\n]*"+scope+"|"+scope+"[^\\n]*ai-react-v8"));
assert.match(component,/ai-control-center-drawer/);
assert.match(component,/ai-menu-control-grid/);
assert.match(component,/data-ai-open-plugins/);
assert.match(component,/data-ai-open-activity=\\{scope\\}/);
assert.match(component,/data-ai-open-permissions=\\{scope\\}/);
assert.match(component,/projectAiHistorySearch/);

// Search, recent conversations and older conversations remain in the existing scope-keyed list.
assert.match(app,/function aiHistoryDateLabel\\(/);
assert.match(app,/aiRenderHistory\\(scope\\)/);
assert.match(app,/data-history-group/);
assert.match(app,/Recentes/);
assert.match(app,/Histórico/);
assert.match(app,/text\\.includes\\(search\\)/);
assert.match(app,/const historySearch=scope==="project"/);
assert.match(app,/function aiSetMenuOpen\\(scope,open\\)/);

// Permission controls keep the original data attributes and IDs used by the saved-permissions logic.
for(const id of [
 "aiPermissionsModal","aiPermissionAllProjects","aiPermissionProjectList","aiPermissionReadFiles",
 "aiPermissionCreateProjects","aiPermissionAttachments","aiPermissionReadFilesProject",
 "aiPermissionOtherProjectsRead","aiPermissionOtherProjectsReadFiles","aiPermissionAttachmentsProject",
 "aiPermissionEditFiles","aiPermissionDatabaseProject","aiPermissionDeployProject","aiPermissionCommits",
 "aiPermissionBranches","aiPermissionDatabase","aiPermissionDeploy"
])assert.ok(html.includes('id="'+id+'"'),"Permissão removida: "+id);
assert.match(html,/ai-permission-group-card/);
assert.match(html,/role="switch"/);
assert.match(html,/ai-permission-level/);
assert.match(css,/\\.ai-permission-group-card/);
assert.match(css,/\\.ai-permission-row:has\\(input:checked\\)/);

// Activity log remains separated by owner, scope and current project.
assert.match(html,/id="aiActivityTotal"/);
assert.match(html,/id="aiActivitySuccess"/);
assert.match(html,/id="aiActivityAttention"/);
assert.match(app,/\\.eq\\("owner_id",uid\\)/);
assert.match(app,/query=scope==="project"\\?query\\.eq\\("project_id",projectId\\):query\\.is\\("project_id",null\\)/);
assert.match(app,/function aiOpenActivity\\(scope\\)/);
assert.match(app,/ai-activity-day/);
assert.match(app,/ai-activity-item-icon/);

// Plugin provider IDs and connect/disconnect data hooks are kept unchanged.
for(const id of ["aiPluginDatabaseGrid","aiPluginDeployGrid","aiPluginsStatus","aiPluginDatabaseConnected","aiPluginDeployConnected","aiPluginTotalConnected"])
 assert.ok(html.includes('id="'+id+'"'),"Área de Plugins em falta: "+id);
assert.match(phase8,/data-ai-plugin-connect=/);
assert.match(phase8,/data-ai-plugin-disconnect=/);
assert.match(phase8,/aiUpdatePluginSummary/);
assert.match(phase8,/ai-plugin-provider-state/);
assert.match(css,/\\.ai-plugin-provider-card/);

// Operation actions retain their delegated selectors and now expose a clear status and confirmation notice.
for(const selector of ["data-ai-create-project","data-ai-confirm-action","data-ai-execute-plugin"])
 assert.ok(phase8.includes(selector),"Operação deixou de estar ligada: "+selector);
assert.match(phase8,/ai-action-card/);
assert.match(phase8,/ai-action-notice/);
assert.match(phase8,/ai-action-status/);
assert.match(css,/\\.ai-action-card/);
assert.match(css,/\\.ai-action-confirm/);

// Test is included in the existing CI test chain.
assert.match(pkg,/"test:dual-ai":\s*"[^"]*ai-control-center-phase2\\.test\\.mjs"/);
console.log("Fase 2 — centro de controlo, conversas, permissões, Plugins, operações e histórico visual: aprovado.");
