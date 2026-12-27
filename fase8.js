/* LUZACODE — Fase 8
 * Centro de Plugins, permissões por âmbito, importação do repositório
 * e confirmações explícitas de commits, branches e Deploys.
 */
(function(){
  "use strict";
  const DB_SERVICES=[
    {id:"supabase",name:"Supabase",mark:"S",description:"PostgreSQL, autenticação e armazenamento.",kind:"database"},
    {id:"firebase",name:"Firebase",mark:"F",description:"Firestore, autenticação e serviços Google.",kind:"database"},
    {id:"neon",name:"Neon",mark:"N",description:"PostgreSQL gerido na nuvem.",kind:"database"},
    {id:"mongodb",name:"MongoDB Atlas",mark:"M",description:"Base de dados de documentos na nuvem.",kind:"database"}
  ];
  const DEPLOY_SERVICES=[
    {id:"cloudflare",name:"Cloudflare Pages",mark:"C",description:"Publicação de sites e aplicações.",kind:"deploy"},
    {id:"netlify",name:"Netlify",mark:"N",description:"Deploy e pré-visualizações de sites.",kind:"deploy"},
    {id:"vercel",name:"Vercel",mark:"▲",description:"Deploy de aplicações e frontends.",kind:"deploy"},
    {id:"render",name:"Render",mark:"R",description:"Publicação de serviço ligado a um repositório Git.",kind:"deploy"}
  ];
  const DB_API="https://luzacode-database-api.vbestofadosclean.workers.dev/api/database";
  const DEPLOY_API="https://luzacode-database-api.vbestofadosclean.workers.dev/api/deploy";
  const $id=id=>document.getElementById(id);
  const providerLabel=id=>[...DB_SERVICES,...DEPLOY_SERVICES].find(x=>x.id===id)?.name||id;
  const safeError=(e,fallback)=>String(e&&e.message||fallback||"Não foi possível concluir a operação.");

  /* Importação no painel de ficheiros do repositório. */
  const baseRepoRenderFiles=repoRenderFiles;
  repoRenderFiles=function(detail){
    let html=baseRepoRenderFiles(detail);
    const fileButton=/<button class="secondary" type="button" data-repo-action="new-file">[\s\S]*?<\/button>/;
    if(!fileButton.test(html))return html;
    html=html.replace(fileButton,match=>match+
      '<button class="secondary repo-file-toolbar-btn" type="button" data-repo-action="import-files">'+luzaIcon("upload",15)+' Importar</button>'+
      '<button class="primary repo-file-toolbar-btn" type="button" data-repo-action="commit">'+luzaIcon("git-commit",15)+' Commit</button>'+
      '<input id="repoImportFilesInput" type="file" multiple hidden aria-label="Seleccionar ficheiros para importar">');
    html=html.replace(/<button class="secondary" type="button" data-repo-action="new-folder">/,'<button class="secondary repo-file-toolbar-btn" type="button" data-repo-action="new-folder">');
    html=html.replace(/<button class="secondary" type="button" data-repo-action="new-file">/,'<button class="secondary repo-file-toolbar-btn" type="button" data-repo-action="new-file">');
    return html;
  };
  const baseRenderRepositoryDetail=renderRepositoryDetail;
  renderRepositoryDetail=function(){
    baseRenderRepositoryDetail();
    const oldCommit=document.querySelector('#repositoryDetail .repository-detail-actions [data-repo-action="commit"]');
    if(oldCommit)oldCommit.remove();
  };
  async function repoImportSelectedFiles(fileList){
    if(!activeRepositoryDetail||!activeRepositoryId)return toast("Abra primeiro um repositório.");
    if(!await repoPrepareDetailMutation())return;
    const selected=Array.from(fileList||[]);
    if(!selected.length)return;
    const conflicts=selected.filter(file=>(activeRepositoryDetail.files||[]).some(item=>
      !item.parentId&&String(item.name).toLowerCase()===String(cleanNodeName(file.name)).toLowerCase()
    ));
    const replace=conflicts.length?confirm("Já existem "+conflicts.length+" ficheiro(s) com o mesmo nome.\n\nOK — substituir os ficheiros existentes.\nCancelar — importar cópias com nomes alternativos."):false;
    const used=new Set(),created=[];
    let failed=0;
    for(const picked of selected){
      try{
        const bytes=new Uint8Array(await picked.arrayBuffer());
        const isText=isTextPayload(picked.name,picked.type,bytes);
        const content=isText?new TextDecoder("utf-8").decode(bytes):bytesToBase64(bytes);
        const mime=previewMimeType({name:picked.name,mimeType:picked.type||"application/octet-stream"});
        const original=cleanNodeName(picked.name)||"ficheiro-importado.txt";
        repoValidateCloudSize([{id:"import",name:original,parentId:null,content:content,binary:!isText,mimeType:picked.type||mime}],"ficheiro importado");
        let target=replace?(activeRepositoryDetail.files||[]).find(item=>!item.parentId&&!used.has(String(item.id))&&String(item.name).toLowerCase()===original.toLowerCase()):null;
        if(target){
          target.content=content;target.binary=!isText;target.mimeType=picked.type||mime;used.add(String(target.id));created.push(target);
        }else{
          const dot=original.lastIndexOf("."),base=dot>0?original.slice(0,dot):original,ext=dot>0?original.slice(dot):"";
          let name=original,n=2;
          const taken=()=> (activeRepositoryDetail.files||[]).some(item=>!item.parentId&&String(item.name).toLowerCase()===name.toLowerCase())||created.some(item=>String(item.name).toLowerCase()===name.toLowerCase());
          while(taken())name=base+" ("+(n++)+")"+ext;
          const file={id:createNodeId("rfile"),name:name,parentId:null,content:content,binary:!isText,mimeType:picked.type||mime,order:Date.now()+created.length};
          activeRepositoryDetail.files.push(file);created.push(file);
        }
      }catch(error){console.warn("Não foi possível importar",picked&&picked.name,error);failed++;}
    }
    if(created.length){
      repoSaveDetailLocal(activeRepositoryId,activeRepositoryDetail.branchName,activeRepositoryDetail);
      repoMarkDetailDirty();
      renderRepositoryDetail();
      toast(created.length+" ficheiro(s) importado(s). Faça Commit para guardar esta versão."+(failed? " "+failed+" falharam.":""));
    }else toast("Não foi possível importar os ficheiros seleccionados.");
  }
  document.addEventListener("click",event=>{
    const button=event.target.closest('[data-repo-action="import-files"]');
    if(!button)return;
    event.preventDefault();event.stopImmediatePropagation();
    $id("repoImportFilesInput")?.click();
  },true);
  document.addEventListener("change",event=>{
    if(event.target&&event.target.id==="repoImportFilesInput"){
      void repoImportSelectedFiles(event.target.files);
      event.target.value="";
    }
  },true);

  /* Permissões: configuração independente para IA principal e IA de cada projecto. */
  aiDefaultPermissions=function(){
    return {projectList:true,allProjects:false,readFiles:false,attachments:true,editFiles:false,
      database:false,deploy:false,commits:false,branches:false,runCode:false};
  };
  aiGetPermissions=function(scope){
    aiLoadAccountState();
    const defaults=aiDefaultPermissions();
    if(scope==="project"){
      const saved=aiPermissionStore.projects[String(activeProjectWorkspaceId||"")]||{};
      return {...defaults,...saved,projectList:false,allProjects:false,runCode:false};
    }
    const saved={...defaults,...(aiPermissionStore.global||{})};
    if(!saved.allProjects){saved.database=false;saved.deploy=false;}
    return saved;
  };
  aiOpenPermissions=function(scope){
    aiSetMenuOpen(scope,false);aiLoadAccountState();aiPermissionEditingScope=scope;
    const project=scope==="project"?projects.find(item=>String(item.id)===String(activeProjectWorkspaceId)):null;
    const label=$id("aiPermissionsScopeLabel"),description=$id("aiPermissionsScopeDescription");
    if(label)label.textContent=scope==="project"?"Projecto · "+(project?.name||"Projecto actual"):"IA principal · Conta";
    if(description)description.textContent=scope==="project"
      ?"Estas opções só se aplicam ao projecto aberto. A IA não recebe acesso aos outros projectos."
      :"Estas opções aplicam-se à IA principal. O acesso global começa desligado.";
    const card=document.querySelector("#aiPermissionsModal .ai-permissions-card");
    if(card)card.dataset.permissionScope=scope;
    const p=aiGetPermissions(scope);
    const values=scope==="project"
      ?{readFilesProject:p.readFiles,attachmentsProject:p.attachments,editFiles:p.editFiles,databaseProject:p.database,deployProject:p.deploy,commits:p.commits,branches:p.branches}
      :{allProjects:p.allProjects,projectList:p.projectList,readFiles:p.readFiles,attachments:p.attachments,database:p.database,deploy:p.deploy};
    Object.entries(values).forEach(([key,value])=>{
      const node=$id("aiPermission"+key.charAt(0).toUpperCase()+key.slice(1));
      if(node)node.checked=!!value;
    });
    const db=$id("aiPermissionDatabase"),deploy=$id("aiPermissionDeploy");
    const globalEnabled=!!p.allProjects;
    if(db)db.disabled=scope==="global"&&!globalEnabled;
    if(deploy)deploy.disabled=scope==="global"&&!globalEnabled;
    const modal=$id("aiPermissionsModal");if(modal)modal.hidden=false;
  };
  aiSavePermissions=function(reset){
    const scope=aiPermissionEditingScope;
    if(scope==="project"){
      const id=String(activeProjectWorkspaceId||"");
      if(!id)return toast("Não foi possível identificar o projecto actual.");
      if(reset)delete aiPermissionStore.projects[id];
      else aiPermissionStore.projects[id]={
        projectList:false,allProjects:false,
        readFiles:!!$id("aiPermissionReadFilesProject")?.checked,
        attachments:!!$id("aiPermissionAttachmentsProject")?.checked,
        editFiles:!!$id("aiPermissionEditFiles")?.checked,
        database:!!$id("aiPermissionDatabaseProject")?.checked,
        deploy:!!$id("aiPermissionDeployProject")?.checked,
        commits:!!$id("aiPermissionCommits")?.checked,
        branches:!!$id("aiPermissionBranches")?.checked,
        runCode:false
      };
    }else{
      if(reset)aiPermissionStore.global=null;
      else{
        const all=!!$id("aiPermissionAllProjects")?.checked;
        aiPermissionStore.global={
          allProjects:all,
          projectList:!!$id("aiPermissionProjectList")?.checked,
          readFiles:!!$id("aiPermissionReadFiles")?.checked,
          attachments:!!$id("aiPermissionAttachments")?.checked,
          editFiles:false,database:all&&!!$id("aiPermissionDatabase")?.checked,
          deploy:all&&!!$id("aiPermissionDeploy")?.checked,
          commits:false,branches:false,runCode:false
        };
      }
    }
    aiSaveState();
    if($id("aiPermissionsModal"))$id("aiPermissionsModal").hidden=true;
    aiRenderScope(scope);
    toast(reset?"Permissões padrão restauradas.":"Permissões da IA guardadas.");
  };
  $id("aiPermissionAllProjects")?.addEventListener("change",event=>{
    const enabled=!!event.target.checked;
    ["aiPermissionDatabase","aiPermissionDeploy"].forEach(id=>{const box=$id(id);if(box){box.disabled=!enabled;if(!enabled)box.checked=false;}});
  });

  /* Centro de Plugins com os oito fornecedores e estado da ligação por projecto. */
  function renderProviderCards(kind){
    const services=kind==="database"?DB_SERVICES:DEPLOY_SERVICES;
    const target=$id(kind==="database"?"aiPluginDatabaseGrid":"aiPluginDeployGrid");
    if(!target)return;
    target.innerHTML=services.map(service=>
      '<article class="ai-plugin-provider-card" data-plugin-card="'+service.kind+'" data-provider="'+service.id+'">'+
        '<div class="ai-plugin-provider-top"><span class="ai-plugin-provider-mark">'+escapeHtml(service.mark)+'</span><span class="ai-plugin-provider-state" data-plugin-state="'+service.id+'">Não ligado</span></div>'+
        '<strong>'+escapeHtml(service.name)+'</strong><p>'+escapeHtml(service.description)+'</p>'+
        '<button type="button" class="secondary" data-ai-plugin-connect="'+service.kind+'" data-provider="'+service.id+'" disabled>Seleccione um projecto</button>'+
      '</article>'
    ).join("");
  }
  function renderPluginProjectOptions(){
    const select=$id("aiPluginTargetProject");if(!select)return;
    const previous=select.value;
    select.innerHTML='<option value="">Seleccione um projecto</option>'+projects.map(project=>
      '<option value="'+escapeHtml(project.id)+'">'+escapeHtml(project.name||"Projecto sem nome")+'</option>'
    ).join("");
    if(projects.some(project=>String(project.id)===String(previous)))select.value=previous;
    else if(projects.length===1)select.value=String(projects[0].id);
  }
  aiRenderPlugins=function(){
    renderPluginProjectOptions();renderProviderCards("database");renderProviderCards("deploy");
    const id=$id("aiPluginTargetProject")?.value||"";
    document.querySelectorAll("[data-ai-plugin-connect]").forEach(button=>button.disabled=!id);
    const status=$id("aiPluginsStatus");
    if(!id){if(status)status.textContent=projects.length?"Seleccione um projecto para consultar as ligações e activar os botões de conexão.":"Crie primeiro um projecto para poder associar serviços.";return;}
    void aiRefreshPluginStatuses();
  };
  async function aiRefreshPluginStatuses(){
    const projectId=$id("aiPluginTargetProject")?.value||"";
    if(!projectId)return;
    const status=$id("aiPluginsStatus");
    if(status)status.textContent="A consultar o estado das ligações deste projecto…";
    try{
      const user=firebaseAuth?.currentUser||currentUser;
      if(!user||typeof user.getIdToken!=="function")throw new Error("Inicie sessão para consultar as ligações.");
      const token=await user.getIdToken();
      const headers={Authorization:"Bearer "+token,Accept:"application/json"};
      const [dbResponse,deployResponse]=await Promise.all([
        fetch(DB_API+"?projectId="+encodeURIComponent(projectId),{headers}),
        fetch(DEPLOY_API+"?projectId="+encodeURIComponent(projectId),{headers})
      ]);
      const [dbData,deployData]=await Promise.all([dbResponse.json().catch(()=>({})),deployResponse.json().catch(()=>({}))]);
      if(!dbResponse.ok)throw new Error(dbData.error||"Não foi possível consultar as bases de dados.");
      if(!deployResponse.ok)throw new Error(deployData.error||"Não foi possível consultar os serviços de Deploy.");
      const connected=new Map();
      (Array.isArray(dbData.connections)?dbData.connections:[]).forEach(item=>connected.set("database:"+item.provider,item));
      (Array.isArray(deployData.connections)?deployData.connections:[]).forEach(item=>connected.set("deploy:"+item.provider,item));
      [...DB_SERVICES,...DEPLOY_SERVICES].forEach(service=>{
        const item=connected.get(service.kind+":"+service.id);
        const state=$id("aiPluginState-"+service.id)||document.querySelector('[data-plugin-state="'+service.id+'"]');
        const button=document.querySelector('[data-ai-plugin-connect="'+service.kind+'"][data-provider="'+service.id+'"]');
        if(state){state.textContent=item?(item.status==="connected"?"Ligado":"Verificar ligação"):"Não ligado";state.classList.toggle("is-connected",!!item&&item.status==="connected");}
        if(button){button.textContent=item?"Gerir ligação":"Conectar";button.disabled=false;}
      });
      if(status)status.textContent="Estado actualizado para "+(projects.find(p=>String(p.id)===String(projectId))?.name||"o projecto")+". As ligações continuam separadas por projecto.";
    }catch(error){
      if(status)status.textContent=safeError(error,"Não foi possível actualizar o estado. Pode abrir a área do projecto para tentar novamente.");
      document.querySelectorAll("[data-ai-plugin-connect]").forEach(button=>button.disabled=!projectId);
    }
  }
  function aiOpenPluginsPhase8(){
    if(!aiLoadAccountState()){toast("Inicie sessão para gerir os Plugins.");return;}
    aiSetMenuOpen("global",false);aiRenderPlugins();
    if($id("aiPluginsModal"))$id("aiPluginsModal").hidden=false;
  }
  async function aiOpenProjectPluginPhase8(projectId,kind,provider){
    const project=projects.find(item=>String(item.id)===String(projectId));
    if(!project||!["database","deploy"].includes(kind))return;
    if($id("aiPluginsModal"))$id("aiPluginsModal").hidden=true;
    const opened=await enterProjectWorkspace(String(project.id),"projects");
    if(!opened)return;
    projectWorkspaceReturnPage="ai";
    setProjectArea(kind,{skipSave:true});
    window.setTimeout(()=>{
      const selector=kind==="database"?'[data-database-provider="'+provider+'"]':'[data-deploy-provider="'+provider+'"]';
      const button=document.querySelector(selector);
      if(button)button.click();
      else toast("Abra a área "+(kind==="database"?"Base de dados":"Deploy")+" para concluir a ligação.");
    },180);
  }
  const selectProject=$id("aiPluginTargetProject");
  selectProject?.addEventListener("change",()=>{document.querySelectorAll("[data-ai-plugin-connect]").forEach(button=>button.disabled=!selectProject.value);void aiRefreshPluginStatuses();});
  aiOpenPlugins=aiOpenPluginsPhase8;
  document.addEventListener("click",event=>{
    const plugin=event.target.closest("[data-ai-plugin-connect]");
    if(plugin){
      const projectId=$id("aiPluginTargetProject")?.value||"";
      if(!projectId){toast("Seleccione primeiro o projecto onde pretende usar este serviço.");return;}
      void aiOpenProjectPluginPhase8(projectId,plugin.dataset.aiPluginConnect,plugin.dataset.provider);
    }
  });

  /* Mensagens: cartões de confirmação para deploy, branches e commits. */
  aiRenderMessageContent=function(message,scope){
    const text=String(message?.content||""),blocks=[],re=/\x60{3}([^\n\x60]*)\n([\s\S]*?)\x60{3}/g;
    let html="",last=0,match;
    while((match=re.exec(text))){
      html+=aiFormatText(text.slice(last,match.index));
      const code=match[2].replace(/\s+$/,""),index=blocks.length;blocks.push(code);
      const label=String(match[1]||"Código").trim();
      const canApply=scope==="project"&&aiGetPermissions("project").editFiles&&!!activeRepositoryDetail&&projectWorkspaceRepositoryReady;
      html+='<div class="ai-code-card"><div class="ai-code-head"><span>'+escapeHtml(label||"Código")+'</span><button type="button" class="ai-copy-code" data-ai-copy-code="'+index+'" data-ai-message-id="'+escapeHtml(message.id||"")+'">Copiar</button></div><pre><code>'+escapeHtml(code)+'</code></pre>';
      if(canApply)html+='<button type="button" class="ai-apply-code" data-ai-apply-code="'+index+'" data-ai-message-id="'+escapeHtml(message.id||"")+'">Aplicar no ficheiro aberto</button>';
      html+='</div>';last=re.lastIndex;
    }
    html+=aiFormatText(text.slice(last));
    if(Array.isArray(message.attachments)&&message.attachments.length)html+='<div class="ai-message-attachments">'+message.attachments.map(item=>'<span>'+luzaIcon("paperclip",14)+' '+escapeHtml(item.name||"Anexo")+'</span>').join("")+'</div>';
    if(Array.isArray(message.pluginActions)&&message.pluginActions.length){
      html+='<div class="ai-plugin-actions">'+message.pluginActions.map(action=>{
        const done=action.status==="completed",failed=action.status==="failed";
        const label=providerLabel(action.provider);
        let icon="cloud-upload",title=label+" · "+(action.projectName||"Projecto"),actionLabel="",details="",attribute="";
        if(action.type==="create_branch"){icon="git-branch";title="Nova branch · "+(action.projectName||"Projecto");actionLabel="Confirmar criação da branch";details="Será criada a branch "+escapeHtml(action.branchName||"nova-branch")+" neste projecto.";attribute="data-ai-confirm-action";}
        else if(action.type==="create_commit"){icon="git-commit";title="Novo commit · "+(action.projectName||"Projecto");actionLabel="Confirmar commit";details="Mensagem: "+escapeHtml(action.message||"Actualizar código");attribute="data-ai-confirm-action";}
        else {title=label+" · "+(action.projectName||"Projecto");actionLabel="Confirmar pré-visualização";details="A publicação será feita apenas em pré-visualização. O serviço Render não é executado pela IA.";attribute="data-ai-execute-plugin";}
        const state=done?"Concluído":failed?"Falhou":"A aguardar confirmação";
        const url=/^https?:\/\//i.test(String(action.url||""))?String(action.url):"";
        let result=done?(url?'<a href="'+escapeHtml(url)+'" target="_blank" rel="noopener noreferrer">Abrir resultado</a>':"A acção foi concluída."):failed?escapeHtml(action.error||"Verifique as permissões e tente novamente."):details;
        const button=done||failed?"":'<button type="button" '+attribute+'="'+escapeHtml(action.id)+'" data-ai-message-id="'+escapeHtml(message.id||"")+'" data-ai-scope="'+scope+'">'+actionLabel+'</button>';
        return '<article class="ai-plugin-action '+(done?"is-complete":failed?"is-error":"")+'"><div class="ai-plugin-action-head">'+luzaIcon(icon,18)+'<div><strong>'+escapeHtml(title)+'</strong><small>'+state+'</small></div></div><p>'+result+'</p>'+button+'</article>';
      }).join("")+'</div>';
    }
    return html;
  };

  async function aiEnsureProjectRepository(project){
    const repo=projectRepositoryByProject(project.id);
    if(!repo)throw new Error("Este projecto ainda não tem um repositório interno.");
    if(repositoryEditorLoaded&&editorDirty){
      const saved=await repoPrepareDetailMutation();
      if(!saved)throw new Error("Guarde as alterações abertas antes de continuar.");
    }
    const branch=String(repo.currentBranch||repo.defaultBranch||"main");
    if(String(activeRepositoryId)!==String(repo.id)||!activeRepositoryDetail||String(activeRepositoryDetail.branchName)!==branch){
      activeRepositoryId=repo.id;activeRepositoryBranch=branch;
      activeRepositoryDetail=await repoLoadDetail(repo.id,branch);
    }
    if(!activeRepositoryDetail)throw new Error("Não foi possível carregar o repositório do projecto.");
    return repo;
  }
  async function aiExecutePluginActionPhase8(messageId,actionId,scope){
    const projectScope=scope==="project";
    const permissions=aiGetPermissions(scope);
    const conversation=aiCurrentConversation(scope);
    const message=conversation.messages.find(item=>String(item.id)===String(messageId));
    const action=message?.pluginActions?.find(item=>String(item.id)===String(actionId));
    if(!action||action.status==="completed")return;
    const project=projects.find(item=>String(item.id)===String(action.projectId));
    if(!project){toast("O projecto desta acção já não está disponível.");return;}
    if(projectScope&&String(project.id)!==String(activeProjectWorkspaceId)){toast("A IA deste projecto só pode agir no projecto aberto.");return;}
    if(action.type==="create_branch"){
      if(!projectScope||!permissions.branches){toast("A criação de branches não está autorizada.");return;}
      try{await aiEnsureProjectRepository(project);}catch(error){toast(safeError(error,"Não foi possível abrir o repositório."));return;}
      if(!confirm("Criar a branch "+String(action.branchName||"")+" no projecto "+(project.name||"este projecto")+"?"))return;
      try{
        const ok=await repoCreateBranch(String(action.branchName||""));
        if(ok===false)throw new Error("A branch não foi criada.");
        action.status="completed";action.updatedAt=new Date().toISOString();toast("Branch criada.");
      }catch(error){action.status="failed";action.error=safeError(error,"Não foi possível criar a branch.");toast(action.error);}
      aiSaveState();aiRenderScope(scope);return;
    }
    if(action.type==="create_commit"){
      if(!projectScope||!permissions.commits){toast("A criação de commits não está autorizada.");return;}
      try{await aiEnsureProjectRepository(project);}catch(error){toast(safeError(error,"Não foi possível abrir o repositório."));return;}
      if(!confirm("Criar commit em "+(project.name||"este projecto")+"?\n\n"+String(action.message||"Actualizar código")))return;
      try{
        const ok=await repoCreateCommit(String(action.message||"Actualizar código"));
        if(ok===false)throw new Error("O commit não foi criado.");
        action.status="completed";action.updatedAt=new Date().toISOString();toast("Commit criado.");
      }catch(error){action.status="failed";action.error=safeError(error,"Não foi possível criar o commit.");toast(action.error);}
      aiSaveState();aiRenderScope(scope);return;
    }
    if(!permissions.deploy){toast("O Deploy não está autorizado.");return;}
    const globalAllowed=!projectScope&&permissions.allProjects&&projects.some(item=>String(item.id)===String(project.id));
    if(!projectScope&&!globalAllowed){toast("A IA principal precisa de autorização para todos os projectos.");return;}
    const provider=String(action.provider||"");
    if(!["cloudflare","netlify","vercel"].includes(provider)){toast("Este serviço não permite pré-visualizações pela IA nesta fase.");return;}
    if(!confirm("Confirmar pré-visualização de "+(project.name||"este projecto")+" em "+providerLabel(provider)+"?\n\nA IA não irá publicar em produção."))return;
    try{
      const tree=await aiLoadProjectFiles(project,400);
      const files=(tree.files||[]).filter(file=>aiSafeProjectFilePath(file.path)).map(file=>({path:file.path,content:file.content,binary:!!file.binary,mimeType:file.mimeType||"application/octet-stream"}));
      if(!files.length)throw new Error("O projecto não tem ficheiros nesta branch.");
      const total=files.reduce((sum,file)=>sum+(file.binary?Math.floor(String(file.content).length*.75):new TextEncoder().encode(String(file.content)).length),0);
      if(total>8*1024*1024)throw new Error("O projecto excede 8 MB para esta pré-visualização.");
      const user=firebaseAuth?.currentUser||currentUser;
      if(!user)throw new Error("Inicie sessão novamente.");
      const token=await user.getIdToken();
      const response=await fetch(LUZACODE_AI_API+"/api/plugins/execute",{
        method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},
        body:JSON.stringify({scope:scope,confirmed:true,projectId:String(project.id),activeProjectId:projectScope?String(activeProjectWorkspaceId):"",projectName:project.name||"Projecto LUZACODE",branchName:tree.branch||"main",provider:provider,permissions:{allProjects:!!permissions.allProjects,deploy:!!permissions.deploy},authorizedProjectIds:projectScope?[String(project.id)]:projects.map(item=>String(item.id)),files:files})
      });
      const data=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(data.error||"O serviço de Deploy não conseguiu criar a pré-visualização.");
      action.status="completed";action.url=data.deployment?.url||data.deployment?.deploymentUrl||"";action.deploymentId=data.deployment?.id||"";action.updatedAt=new Date().toISOString();
      toast("Pré-visualização solicitada em "+providerLabel(provider)+".");
    }catch(error){action.status="failed";action.error=safeError(error,"Não foi possível concluir o Deploy.");toast(action.error);}
    aiSaveState();aiRenderScope(scope);
  }
  document.addEventListener("click",event=>{
    const action=event.target.closest("[data-ai-confirm-action]");
    if(action){event.preventDefault();event.stopImmediatePropagation();void aiExecutePluginActionPhase8(action.dataset.aiMessageId,action.dataset.aiConfirmAction,action.dataset.aiScope);return;}
    const deploy=event.target.closest("[data-ai-execute-plugin]");
    if(deploy){event.preventDefault();event.stopImmediatePropagation();void aiExecutePluginActionPhase8(deploy.dataset.aiMessageId,deploy.dataset.aiExecutePlugin,deploy.dataset.aiScope||"global");return;}
  },true);
  aiExecutePluginAction=aiExecutePluginActionPhase8;

  /* Estado da área de Plugins actualiza-se sempre que for reaberta. */
  const oldScopeOpen=aiOpenScope;
  aiOpenScope=function(scope){
    oldScopeOpen(scope);
  };
})();