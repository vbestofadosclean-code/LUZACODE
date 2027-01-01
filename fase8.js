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
  const DB_API="https://luzacode-database-api-fase5-preview.vbestofadosclean.workers.dev/api/database";
  const DEPLOY_API="https://luzacode-database-api-fase5-preview.vbestofadosclean.workers.dev/api/deploy";
  const ACCOUNT_PLUGIN_API="https://luzacode-account-plugins-preview.vbestofadosclean.workers.dev";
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
    // Capturar os File antes de qualquer await: o input é limpo no listener
    // change e um FileList vivo ficaria vazio depois de limpar o input.
    const selected=Array.from(fileList||[]);
    if(!selected.length)return;
    const maxFileBytes=25*1024*1024,maxBatchBytes=50*1024*1024;
    let totalImportedBytes=0;
    if(!activeRepositoryDetail||!activeRepositoryId)return toast("Abra primeiro um repositório.");
    if(!await repoPrepareDetailMutation())return;
    const conflicts=selected.filter(file=>(activeRepositoryDetail.files||[]).some(item=>
      !item.parentId&&String(item.name).toLowerCase()===String(cleanNodeName(file.name)).toLowerCase()
    ));
    const replace=conflicts.length?confirm("Já existem "+conflicts.length+" ficheiro(s) com o mesmo nome.\n\nOK — substituir os ficheiros existentes.\nCancelar — importar cópias com nomes alternativos."):false;
    const used=new Set(),created=[],failureMessages=[];
    let failed=0;
    for(const picked of selected){
      try{
        const pickedBytes=Number(picked.size)||0;
        if(pickedBytes>maxFileBytes)throw new Error("O limite por ficheiro é 25 MB.");
        if(totalImportedBytes+pickedBytes>maxBatchBytes)throw new Error("Esta selecção ultrapassa 50 MB no total. Importe os restantes ficheiros numa segunda selecção.");
        const bytes=new Uint8Array(await picked.arrayBuffer());
        const isText=isTextPayload(picked.name,picked.type,bytes);
        const content=isText?new TextDecoder("utf-8").decode(bytes):bytesToBase64(bytes);
        const mime=previewMimeType({name:picked.name,mimeType:picked.type||"application/octet-stream"});
        const original=cleanNodeName(picked.name)||"ficheiro-importado.txt";
        repoValidateCloudSize([{id:"import",name:original,parentId:null,content:content,binary:!isText,mimeType:picked.type||mime}],"ficheiro importado");
        let target=replace?(activeRepositoryDetail.files||[]).find(item=>!item.parentId&&!used.has(String(item.id))&&String(item.name).toLowerCase()===original.toLowerCase()):null;
        if(target){
          target.content=content;target.binary=!isText;target.mimeType=picked.type||mime;target.size=pickedBytes;
        }else{
          const dot=original.lastIndexOf("."),base=dot>0?original.slice(0,dot):original,ext=dot>0?original.slice(dot):"";
          let name=original,n=2;
          const taken=()=> (activeRepositoryDetail.files||[]).some(item=>!item.parentId&&String(item.name).toLowerCase()===name.toLowerCase())||created.some(item=>String(item.name).toLowerCase()===name.toLowerCase());
          while(taken())name=base+" ("+(n++)+")"+ext;
          const file={id:createNodeId("rfile"),name:name,parentId:null,content:content,binary:!isText,mimeType:picked.type||mime,size:pickedBytes,order:Date.now()+created.length};
          activeRepositoryDetail.files.push(file);created.push(file);
        totalImportedBytes+=pickedBytes;
        }
      }catch(error){
        console.warn("Não foi possível importar",picked&&picked.name,error);
        failed++;
        failureMessages.push((picked&&picked.name?String(picked.name)+": ":"")+safeError(error,"Falha ao ler este ficheiro."));
      }
    }
    if(created.length){
      repoSaveDetailLocal(activeRepositoryId,activeRepositoryDetail.branchName,activeRepositoryDetail);
      repoMarkDetailDirty();
      renderRepositoryDetail();
      const failureText=failed?" "+failed+" falharam: "+failureMessages.slice(0,3).join(" · ")+(failureMessages.length>3?" · …":""):"";
      toast(created.length+" ficheiro(s) importado(s). Faça Commit para guardar esta versão."+failureText);
    }else if(failed){
      toast("Nenhum ficheiro foi importado. "+failureMessages.slice(0,3).join(" · "));
    }else toast("Não foi possível importar os ficheiros seleccionados.");
  }
  document.addEventListener("click",event=>{
    const target=event.target;
    const button=target&&typeof target.closest==="function"?target.closest('[data-repo-action="import-files"]'):null;
    if(!button)return;
    event.preventDefault();event.stopImmediatePropagation();
    const input=$id("repoImportFilesInput");
    if(!input){toast("Não foi possível abrir o selector de ficheiros. Actualize o repositório e tente novamente.");return;}
    input.click();
  },true);
  document.addEventListener("change",event=>{
    const input=event.target;
    if(input&&input.id==="repoImportFilesInput"){
      // O FileList tem de ser copiado antes de limpar o input.
      const selectedFiles=Array.from(input.files||[]);
      input.value="";
      void repoImportSelectedFiles(selectedFiles).catch(error=>{
        console.error("Falha inesperada na importação do repositório:",error);
        toast(safeError(error,"Não foi possível importar os ficheiros seleccionados."));
      });
    }
  },true);

  /* Editor: zona explícita para a raiz e arrastar/soltar compatível com toque. */
  const baseRenderFileTree=renderFileTree;
  renderFileTree=function(){
    baseRenderFileTree();
    const tree=$id("fileTree");
    if(!tree||!editorProject)return;
    const previous=tree.querySelector(".file-root-drop");
    if(previous)previous.remove();
    const root=document.createElement("div");
    root.className="file-root-drop";
    root.dataset.dropTarget="root";
    root.setAttribute("role","region");
    root.setAttribute("aria-label","Raiz do projecto. Largue aqui para retirar um ficheiro de uma pasta.");
    root.innerHTML=luzaIcon("folder-open",15)+"<span>Raiz do projecto</span><small>Largue aqui para retirar da pasta</small>";
    tree.prepend(root);
  };
  const fileTree=$id("fileTree");
  if(fileTree&&editorProject)renderFileTree();
  let touchFileDrag=null,touchFileDragTimer=null,touchFileDragGhost=null,touchClickBlockedUntil=0;
  function clearTouchFileDrag(){
    if(touchFileDragTimer){clearTimeout(touchFileDragTimer);touchFileDragTimer=null;}
    if(touchFileDragGhost){touchFileDragGhost.remove();touchFileDragGhost=null;}
    $id("fileTree")?.classList.remove("touch-dragging");
    $id("fileTree")?.querySelectorAll(".drop-target,.drop-active").forEach(node=>node.classList.remove("drop-target","drop-active"));
  }
  function touchDropTargetAt(x,y){
    const target=document.elementFromPoint(x,y);
    const folder=target?.closest?.('.folder-node[data-drop-target="folder"]');
    if(folder)return {type:"folder",id:String(folder.dataset.nodeId),node:folder};
    const root=target?.closest?.(".file-root-drop");
    if(root)return {type:"root",id:null,node:root};
    return null;
  }
  fileTree?.addEventListener("pointerdown",event=>{
    if(event.pointerType!=="touch"&&event.pointerType!=="pen")return;
    const node=event.target.closest('.file-node[data-node-type="file"][data-node-id]');
    if(!node||event.target.closest("[data-node-action]"))return;
    const id=String(node.dataset.nodeId);
    if(!getFileById(id))return;
    touchFileDrag={id,startX:event.clientX,startY:event.clientY,x:event.clientX,y:event.clientY,active:false};
    touchFileDragTimer=setTimeout(()=>{
      if(!touchFileDrag||touchFileDrag.id!==id)return;
      touchFileDrag.active=true;
      const label=node.querySelector(".file-name")?.textContent?.trim()||"Ficheiro";
      touchFileDragGhost=document.createElement("div");
      touchFileDragGhost.className="file-drag-ghost";
      touchFileDragGhost.textContent=label;
      document.body.appendChild(touchFileDragGhost);
      $id("fileTree")?.classList.add("touch-dragging");
      node.classList.add("dragging");
      touchFileDragGhost.style.left=touchFileDrag.x+"px";
      touchFileDragGhost.style.top=touchFileDrag.y+"px";
      event.preventDefault();
    },420);
  },{passive:false});
  document.addEventListener("pointermove",event=>{
    if(!touchFileDrag)return;
    touchFileDrag.x=event.clientX;touchFileDrag.y=event.clientY;
    const distance=Math.hypot(event.clientX-touchFileDrag.startX,event.clientY-touchFileDrag.startY);
    if(!touchFileDrag.active&&distance>12){
      clearTouchFileDrag();touchFileDrag=null;return;
    }
    if(!touchFileDrag.active)return;
    event.preventDefault();
    if(touchFileDragGhost){
      touchFileDragGhost.style.left=event.clientX+"px";
      touchFileDragGhost.style.top=event.clientY+"px";
    }
    const tree=$id("fileTree");
    tree?.querySelectorAll(".drop-target,.drop-active").forEach(node=>node.classList.remove("drop-target","drop-active"));
    const target=touchDropTargetAt(event.clientX,event.clientY);
    if(target)target.node.classList.add(target.type==="folder"?"drop-target":"drop-active");
  },{passive:false});
  function finishTouchFileDrag(event){
    if(!touchFileDrag)return;
    const drag=touchFileDrag;
    const active=drag.active;
    const target=active?touchDropTargetAt(event.clientX,event.clientY):null;
    touchFileDrag=null;
    clearTouchFileDrag();
    if(active){
      touchClickBlockedUntil=Date.now()+650;
      if(target){
        moveFileToFolder(drag.id,target.type==="folder"?target.id:null);
      }else{
        toast("Largue o ficheiro sobre uma pasta ou na zona «Raiz do projecto».");
      }
    }
  }
  document.addEventListener("pointerup",finishTouchFileDrag);
  document.addEventListener("pointercancel",()=>{
    touchFileDrag=null;clearTouchFileDrag();
  });
  fileTree?.addEventListener("click",event=>{
    if(Date.now()<touchClickBlockedUntil){
      event.preventDefault();event.stopImmediatePropagation();touchClickBlockedUntil=0;
    }
  },true);
  fileTree?.addEventListener("dragover",event=>{
    const isInternal=!!document.querySelector("#fileTree .file-node.dragging");
    const root=fileTree.querySelector(".file-root-drop");
    if(!root)return;
    if(isInternal&&!event.target.closest('.folder-node[data-drop-target="folder"]'))root.classList.add("drop-active");
    else root.classList.remove("drop-active");
  });
  fileTree?.addEventListener("dragleave",event=>{
    if(event.relatedTarget&&fileTree.contains(event.relatedTarget))return;
    fileTree.querySelector(".file-root-drop")?.classList.remove("drop-active");
  });
  /* Permissões: configuração independente para IA principal e IA de cada projecto. */
  aiDefaultPermissions=function(){
    return {projectList:true,allProjects:false,readFiles:false,attachments:true,editFiles:false,
      database:false,deploy:false,commits:false,branches:false,runCode:false,
      createProjects:false,otherProjectsRead:false,otherProjectsReadFiles:false};
  };
  aiGetPermissions=function(scope){
    aiLoadAccountState();
    const defaults=aiDefaultPermissions();
    if(scope==="project"){
      const saved=aiPermissionStore.projects[String(activeProjectWorkspaceId||"")]||{};
      return {...defaults,...saved,projectList:false,allProjects:false,runCode:false,
        otherProjectsRead:!!saved.otherProjectsRead,
        otherProjectsReadFiles:!!saved.otherProjectsRead&&!!saved.otherProjectsReadFiles,
        createProjects:false};
    }
    const saved={...defaults,...(aiPermissionStore.global||{})};
    saved.otherProjectsRead=false;saved.otherProjectsReadFiles=false;
    return saved;
  };
  aiOpenPermissions=function(scope){
    aiSetMenuOpen(scope,false);aiLoadAccountState();aiPermissionEditingScope=scope;
    const project=scope==="project"?projects.find(item=>String(item.id)===String(activeProjectWorkspaceId)):null;
    const label=$id("aiPermissionsScopeLabel"),description=$id("aiPermissionsScopeDescription");
    if(label)label.textContent=scope==="project"?"Projecto · "+(project?.name||"Projecto actual"):"IA principal · Conta";
    if(description)description.textContent=scope==="project"
      ?"A IA só pode consultar outros projectos em leitura quando activares explicitamente estas permissões."
      :"Estas opções aplicam-se à IA principal. O acesso a projectos e a leitura do código são permissões independentes.";
    const card=document.querySelector("#aiPermissionsModal .ai-permissions-card");
    if(card)card.dataset.permissionScope=scope;
    const p=aiGetPermissions(scope);
    const values=scope==="project"
      ?{readFilesProject:p.readFiles,attachmentsProject:p.attachments,editFiles:p.editFiles,databaseProject:p.database,deployProject:p.deploy,
        commits:p.commits,branches:p.branches,otherProjectsRead:p.otherProjectsRead,otherProjectsReadFiles:p.otherProjectsReadFiles}
      :{allProjects:p.allProjects,projectList:p.projectList,readFiles:p.readFiles,attachments:p.attachments,
        database:p.database,deploy:p.deploy,createProjects:p.createProjects};
    Object.entries(values).forEach(([key,value])=>{
      const node=$id("aiPermission"+key.charAt(0).toUpperCase()+key.slice(1));
      if(node)node.checked=!!value;
    });
    const db=$id("aiPermissionDatabase"),deploy=$id("aiPermissionDeploy");
    if(db)db.disabled=scope!=="global";
    if(deploy)deploy.disabled=scope!=="global";
    const crossFiles=$id("aiPermissionOtherProjectsReadFiles");
    if(crossFiles)crossFiles.disabled=scope!=="project"||!p.otherProjectsRead;
    const createProjects=$id("aiPermissionCreateProjects");
    if(createProjects)createProjects.disabled=scope!=="global";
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
        otherProjectsRead:!!$id("aiPermissionOtherProjectsRead")?.checked,
        otherProjectsReadFiles:!!$id("aiPermissionOtherProjectsRead")?.checked&&!!$id("aiPermissionOtherProjectsReadFiles")?.checked,
        createProjects:false,runCode:false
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
          createProjects:!!$id("aiPermissionCreateProjects")?.checked,
          editFiles:false,database:!!$id("aiPermissionDatabase")?.checked,
          deploy:!!$id("aiPermissionDeploy")?.checked,
          commits:false,branches:false,runCode:false,
          otherProjectsRead:false,otherProjectsReadFiles:false
        };
      }
    }
    aiSaveState();
    if($id("aiPermissionsModal"))$id("aiPermissionsModal").hidden=true;
    aiRenderScope(scope);
    toast(reset?"Permissões padrão restauradas.":"Permissões da IA guardadas.");
  };
  $id("aiPermissionOtherProjectsRead")?.addEventListener("change",event=>{
    const files=$id("aiPermissionOtherProjectsReadFiles");
    if(files){files.disabled=!event.target.checked;if(!event.target.checked)files.checked=false;}
  });
  /* Plugins globais: ligação validada à conta do utilizador, sem selector de projecto. */
  const PLUGIN_FIELDS={
    supabase:[{name:"accessToken",label:"Personal Access Token",type:"password",required:true,help:"Token da Management API. Use o menor conjunto de permissões necessário."}],
    firebase:[{name:"serviceAccountJson",label:"JSON da conta de serviço Google",type:"textarea",required:true,help:"Cole o JSON da conta de serviço. A chave privada será cifrada no servidor; nunca a envie na conversa com a IA."}],
    neon:[{name:"apiKey",label:"API key",type:"password",required:true},{name:"orgId",label:"ID da organização (opcional)",type:"text",required:false}],
    mongodb:[{name:"clientId",label:"Service Account Client ID",type:"text",required:true},{name:"clientSecret",label:"Service Account Client Secret",type:"password",required:true,help:"A Atlas recomenda Service Accounts OAuth em vez das API keys legadas."}],
    cloudflare:[{name:"apiToken",label:"API Token",type:"password",required:true,help:"Crie um token com as permissões mínimas para gerir Pages."},{name:"accountId",label:"Account ID",type:"text",required:true}],
    netlify:[{name:"accessToken",label:"Personal Access Token",type:"password",required:true}],
    vercel:[{name:"accessToken",label:"Access Token",type:"password",required:true},{name:"teamId",label:"Team ID (opcional)",type:"text",required:false}],
    render:[{name:"apiKey",label:"API Key",type:"password",required:true}]
  };
  const pluginName=id=>[...DB_SERVICES,...DEPLOY_SERVICES].find(service=>service.id===id)?.name||id;
  function aiPluginUser(){
    return firebaseAuth?.currentUser||currentUser||null;
  }
  function aiPluginToken(){
    const user=aiPluginUser();
    if(!user||typeof user.getIdToken!=="function")throw new Error("Inicie sessão para gerir as ligações.");
    return user.getIdToken();
  }
  function ensurePluginCredentialModal(){
    let modal=$id("aiPluginCredentialModal");
    if(modal)return modal;
    modal=document.createElement("div");
    modal.id="aiPluginCredentialModal";
    modal.className="ai-permissions-modal ai-plugins-modal";
    modal.hidden=true;
    modal.innerHTML=
      '<button type="button" class="ai-modal-backdrop" data-plugin-credential-close aria-label="Fechar ligação"></button>'+
      '<section class="ai-permissions-card ai-plugin-credential-card" role="dialog" aria-modal="true" aria-labelledby="aiPluginCredentialTitle">'+
        '<header><div><span class="eyebrow">LIGAÇÃO SEGURA À CONTA</span><h2 id="aiPluginCredentialTitle">Conectar serviço</h2><p id="aiPluginCredentialDescription">A ligação será validada antes de ser guardada.</p></div><button type="button" class="provider-modal-close" data-plugin-credential-close aria-label="Fechar">×</button></header>'+
        '<form id="aiPluginCredentialForm" autocomplete="off"><div id="aiPluginCredentialFields" class="ai-plugin-credential-fields"></div>'+
          '<p class="ai-plugin-credential-note">Os dados são enviados directamente para o Worker seguro do LUZACODE por HTTPS. Não são guardados neste dispositivo nem enviados ao modelo de IA.</p>'+
          '<div id="aiPluginCredentialError" class="ai-plugins-status" role="status" aria-live="polite"></div>'+
          '<footer><button type="button" class="secondary" data-plugin-credential-close>Cancelar</button><button type="submit" class="primary" id="aiPluginCredentialSubmit">Validar e conectar</button></footer>'+
        '</form>'+
      '</section>';
    document.body.appendChild(modal);
    modal.addEventListener("click",event=>{
      if(event.target.closest("[data-plugin-credential-close]"))modal.hidden=true;
    });
    modal.querySelector("#aiPluginCredentialForm").addEventListener("submit",aiSubmitPluginCredentials);
    return modal;
  }
  let aiPluginEditingProvider="";
  function aiOpenPluginCredentialForm(provider){
    const fields=PLUGIN_FIELDS[provider];
    if(!fields)return;
    const modal=ensurePluginCredentialModal();
    aiPluginEditingProvider=provider;
    $id("aiPluginCredentialTitle").textContent="Conectar "+pluginName(provider);
    $id("aiPluginCredentialDescription").textContent="Liga a IA principal à tua conta existente de "+pluginName(provider)+". Esta ligação fica disponível para qualquer projecto, sem dar automaticamente acesso ao código dos projectos.";
    const target=$id("aiPluginCredentialFields");
    target.innerHTML=fields.map(field=>{
      const id="aiPluginField-"+field.name;
      const control=field.type==="textarea"
        ?'<textarea id="'+id+'" data-plugin-field="'+field.name+'" rows="6" spellcheck="false" autocomplete="off" '+(field.required?"required":"")+'></textarea>'
        :'<input id="'+id+'" data-plugin-field="'+field.name+'" type="'+field.type+'" autocomplete="off" autocapitalize="off" '+(field.required?"required":"")+' />';
      return '<label class="ai-plugin-credential-field" for="'+id+'"><span>'+escapeHtml(field.label)+(field.required?' <em>Obrigatório</em>':'')+'</span>'+control+(field.help?'<small>'+escapeHtml(field.help)+'</small>':'')+'</label>';
    }).join("");
    $id("aiPluginCredentialError").textContent="";
    $id("aiPluginCredentialSubmit").disabled=false;
    $id("aiPluginCredentialSubmit").textContent="Validar e conectar";
    modal.hidden=false;
    modal.querySelector("input,textarea")?.focus();
  }
  async function aiSubmitPluginCredentials(event){
    event.preventDefault();
    const provider=aiPluginEditingProvider;
    if(!provider)return;
    const button=$id("aiPluginCredentialSubmit"),error=$id("aiPluginCredentialError");
    const credentials={};
    document.querySelectorAll("#aiPluginCredentialFields [data-plugin-field]").forEach(field=>{
      credentials[field.dataset.pluginField]=field.value.trim();
    });
    button.disabled=true;button.textContent="A validar…";error.textContent="A validar a conta no próprio serviço…";
    try{
      const token=await aiPluginToken();
      const response=await fetch(ACCOUNT_PLUGIN_API+"/api/connections",{
        method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json",Accept:"application/json"},
        body:JSON.stringify({provider,credentials})
      });
      const data=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(data.error||"Não foi possível validar esta ligação.");
      document.querySelectorAll("#aiPluginCredentialFields input,#aiPluginCredentialFields textarea").forEach(field=>field.value="");
      $id("aiPluginCredentialModal").hidden=true;
      toast(pluginName(provider)+" conectado e validado.");
      await aiRefreshPluginStatuses();
    }catch(err){
      error.textContent=safeError(err,"Não foi possível concluir a ligação.");
      button.disabled=false;button.textContent="Tentar novamente";
    }
  }
  function aiUpdatePluginSummary(databaseCount,deployCount){
    const database=$id("aiPluginDatabaseConnected"),deploy=$id("aiPluginDeployConnected"),total=$id("aiPluginTotalConnected");
    if(database)database.textContent=databaseCount===null?"—":databaseCount+" / "+DB_SERVICES.length;
    if(deploy)deploy.textContent=deployCount===null?"—":deployCount+" / "+DEPLOY_SERVICES.length;
    if(total)total.textContent=databaseCount===null||deployCount===null?"—":String(databaseCount+deployCount);
  }
  function renderProviderCards(kind){
    const services=kind==="database"?DB_SERVICES:DEPLOY_SERVICES;
    const target=$id(kind==="database"?"aiPluginDatabaseGrid":"aiPluginDeployGrid");
    if(!target)return;
    target.innerHTML=services.map(service=>
      '<article class="ai-plugin-provider-card" data-plugin-card="'+service.kind+'" data-provider="'+service.id+'">'+
        '<div class="ai-plugin-provider-top"><span class="ai-plugin-provider-mark">'+escapeHtml(service.mark)+'</span><span class="ai-plugin-provider-state" data-plugin-state="'+service.id+'" data-status="checking">A verificar</span></div>'+
        '<div class="ai-plugin-provider-copy"><span class="ai-plugin-provider-category">'+(kind==="database"?"BASE DE DADOS":"DEPLOY")+'</span><strong>'+escapeHtml(service.name)+'</strong></div>'+
        '<p>'+escapeHtml(service.description)+'</p>'+
        '<div class="ai-plugin-provider-actions"><button type="button" class="secondary ai-plugin-connect-action" data-ai-plugin-connect="'+service.kind+'" data-provider="'+service.id+'" disabled>Conectar</button>'+
        '<button type="button" class="secondary ai-plugin-disconnect" data-ai-plugin-disconnect="'+service.id+'" hidden>Desligar</button></div>'+
      '</article>'
    ).join("");
  }
  aiRenderPlugins=function(){
    renderProviderCards("database");renderProviderCards("deploy");
    const status=$id("aiPluginsStatus");
    aiUpdatePluginSummary(null,null);
    if(status)status.textContent="A verificar a disponibilidade do serviço seguro…";
    void aiCheckPluginService();
  };
  async function aiCheckPluginService(){
    const status=$id("aiPluginsStatus");
    const buttons=[...document.querySelectorAll("[data-ai-plugin-connect]")];
    buttons.forEach(button=>button.disabled=true);
    try{
      const response=await fetch(ACCOUNT_PLUGIN_API+"/health",{headers:{Accept:"application/json"}});
      const health=await response.json().catch(()=>({}));
      if(!response.ok||health.connectionsEnabled!==true){
        if(status)status.textContent="O serviço seguro de ligações ainda não está activo neste preview. Por segurança, os campos de credenciais permanecem bloqueados até a cifragem no servidor estar configurada.";
        document.querySelectorAll("[data-plugin-state]").forEach(state=>{state.textContent="Configuração pendente";state.dataset.status="unavailable";});
        aiUpdatePluginSummary(null,null);
        return;
      }
      buttons.forEach(button=>button.disabled=false);
      await aiRefreshPluginStatuses();
    }catch(_){
      if(status)status.textContent="O serviço seguro de ligações ainda não está disponível neste preview. Nenhuma credencial será solicitada enquanto a ligação segura não estiver pronta.";
      document.querySelectorAll("[data-plugin-state]").forEach(state=>{state.textContent="Serviço indisponível";state.dataset.status="unavailable";});
      aiUpdatePluginSummary(null,null);
    }
  }
  async function aiRefreshPluginStatuses(){
    const status=$id("aiPluginsStatus");
    try{
      const token=await aiPluginToken();
      const response=await fetch(ACCOUNT_PLUGIN_API+"/api/connections",{
        headers:{Authorization:"Bearer "+token,Accept:"application/json"}
      });
      const data=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(data.error||"Não foi possível consultar as ligações.");
      const connected=new Map((Array.isArray(data.connections)?data.connections:[]).map(item=>[item.provider,item]));
      [...DB_SERVICES,...DEPLOY_SERVICES].forEach(service=>{
        const item=connected.get(service.id),state=document.querySelector('[data-plugin-state="'+service.id+'"]');
        const button=document.querySelector('[data-ai-plugin-connect][data-provider="'+service.id+'"]');
        const disconnect=document.querySelector('[data-ai-plugin-disconnect="'+service.id+'"]');
        if(state){
          state.textContent=item?.status==="connected"?"Ligado à conta":"Não ligado";
          state.dataset.status=item?.status==="connected"?"connected":"disconnected";
          state.classList.toggle("is-connected",item?.status==="connected");
        }
        if(button)button.textContent=item?.status==="connected"?"Gerir ligação":"Conectar";
        if(disconnect)disconnect.hidden=item?.status!=="connected";
      });
      const databaseCount=DB_SERVICES.filter(service=>connected.get(service.id)?.status==="connected").length;
      const deployCount=DEPLOY_SERVICES.filter(service=>connected.get(service.id)?.status==="connected").length;
      aiUpdatePluginSummary(databaseCount,deployCount);
      if(status)status.textContent="As ligações são globais da conta e podem ser reutilizadas entre projectos. A IA só pode executar as operações que já estejam activadas e autorizadas.";
    }catch(error){
      if(status)status.textContent=safeError(error,"Não foi possível consultar as ligações.");
      document.querySelectorAll("[data-plugin-state]").forEach(state=>{state.textContent="Estado indisponível";state.dataset.status="unavailable";});
      aiUpdatePluginSummary(null,null);
    }
  }
  async function aiDisconnectPlugin(provider){
    if(!confirm("Desligar "+pluginName(provider)+" da IA principal? A credencial cifrada será removida do armazenamento de Plugins."))return;
    try{
      const token=await aiPluginToken();
      const response=await fetch(ACCOUNT_PLUGIN_API+"/api/connections/"+encodeURIComponent(provider),{
        method:"DELETE",headers:{Authorization:"Bearer "+token,Accept:"application/json"}
      });
      const data=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(data.error||"Não foi possível desligar o serviço.");
      toast(pluginName(provider)+" desligado.");
      await aiRefreshPluginStatuses();
    }catch(error){toast(safeError(error,"Não foi possível desligar o serviço."));}
  }
  function aiOpenPluginsPhase8(){
    if(!aiLoadAccountState()){toast("Inicie sessão para gerir os Plugins.");return;}
    aiSetMenuOpen("global",false);aiRenderPlugins();
    if($id("aiPluginsModal"))$id("aiPluginsModal").hidden=false;
  }
  aiOpenPlugins=aiOpenPluginsPhase8;
  document.addEventListener("click",event=>{
    const connect=event.target.closest("[data-ai-plugin-connect]");
    if(connect){aiOpenPluginCredentialForm(connect.dataset.provider);return;}
    const disconnect=event.target.closest("[data-ai-plugin-disconnect]");
    if(disconnect)void aiDisconnectPlugin(disconnect.dataset.aiPluginDisconnect);
  });
  /* Mensagens: cartões visuais de operações, estado e confirmação explícita. */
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
      const cards=message.pluginActions.map(action=>{
        const done=action.status==="completed",failed=action.status==="failed",type=String(action.type||"");
        let icon="cloud-upload",title="",label="",details="",attribute="",result="",typeLabel="",notice="";
        if(type==="create_project"&&scope==="global"){
          icon="folder-plus";title="Novo projecto · "+String(action.projectName||"Projecto");
          typeLabel="Criação assistida de projecto";
          label="Rever no assistente de criação";
          details="A IA preparou o nome e a descrição. Escolhe o tipo e o modelo e confirma a criação no assistente.";
          notice="Nada será criado nesta conversa. O assistente abre para reveres os dados e confirmares a criação.";
          attribute="data-ai-create-project";
        }else if(type==="create_branch"&&scope==="project"){
          icon="git-branch";title="Nova branch · "+String(action.projectName||"Projecto");
          typeLabel="Alteração ao repositório";
          label="Confirmar criação da branch";
          details="Será criada a branch "+String(action.branchName||"nova-branch")+" neste projecto.";
          notice="Esta operação altera o repositório do projecto actual e só será executada depois da tua confirmação.";
          attribute="data-ai-confirm-action";
        }else if(type==="create_commit"&&scope==="project"){
          icon="git-commit";title="Novo commit · "+String(action.projectName||"Projecto");
          typeLabel="Gravação no repositório";
          label="Confirmar commit";
          details="Mensagem: "+String(action.message||"Actualizar código");
          notice="Um commit grava uma nova versão no repositório. Confirma a mensagem antes de continuar.";
          attribute="data-ai-confirm-action";
        }else if(type==="deploy_preview"){
          icon="cloud-upload";title=providerLabel(action.provider)+" · "+String(action.projectName||"Projecto");
          typeLabel="Publicação de pré-visualização";
          label="Confirmar pré-visualização";
          details="A publicação será feita apenas em pré-visualização.";
          notice="Apenas o ambiente PREVIEW será usado. A versão de produção não será alterada.";
          attribute="data-ai-execute-plugin";
        }else return "";
        const state=done?"Concluída":failed?"Falhou":"A aguardar confirmação";
        const statusClass=done?"is-complete":failed?"is-error":"is-pending";
        const statusIcon=done?"check-circle":failed?"alert-circle":"clock";
        const safeUrl=/^https?:\/\//i.test(String(action.url||""))?String(action.url):"";
        if(done)result=type==="create_project"?"Projecto criado e adicionado à tua conta.":(safeUrl?'<a href="'+escapeHtml(safeUrl)+'" target="_blank" rel="noopener noreferrer">Abrir resultado</a>':"A operação foi concluída.");
        else if(failed)result=escapeHtml(action.error||"Verifica as permissões e tenta novamente.");
        else result=escapeHtml(details);
        const button=done||failed?"":'<button type="button" class="ai-action-confirm" '+attribute+'="'+escapeHtml(action.id)+'" data-ai-message-id="'+escapeHtml(message.id||"")+'" data-ai-scope="'+scope+'" aria-label="'+escapeHtml(label)+'">'+escapeHtml(label)+'</button>';
        return '<article class="ai-plugin-action ai-action-card '+statusClass+'" data-ai-action-type="'+escapeHtml(type)+'" aria-live="polite">'+
          '<div class="ai-action-card-head"><span class="ai-action-icon">'+luzaIcon(icon,19)+'</span>'+
          '<div class="ai-action-card-title"><span class="ai-action-type-label">'+escapeHtml(typeLabel)+'</span><strong>'+escapeHtml(title)+'</strong><small>'+escapeHtml(scope==="project"?"Projecto actual":"IA principal")+'</small></div>'+
          '<span class="ai-action-status">'+luzaIcon(statusIcon,13)+' '+escapeHtml(state)+'</span></div>'+
          '<div class="ai-action-card-body"><p>'+result+'</p>'+
          (done||failed?"":'<div class="ai-action-notice">'+luzaIcon("shield-alert",15)+'<span>'+escapeHtml(notice)+'</span></div>')+
          button+'</div></article>';
      }).filter(Boolean);
      if(cards.length)html+='<div class="ai-plugin-actions ai-operation-list" aria-label="Operações propostas">'+cards.join("")+'</div>';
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
  let aiPendingProjectCreation=null;
  function aiStartProjectCreationFromAI(messageId,actionId,scope){
    if(scope!=="global"){toast("Só a IA principal pode propor a criação de um projecto.");return;}
    if(!aiGetPermissions("global").createProjects){toast("Activa a permissão para criar projectos nas permissões da IA principal.");return;}
    const conversation=aiCurrentConversation("global");
    const message=conversation.messages.find(item=>String(item.id)===String(messageId));
    const action=message?.pluginActions?.find(item=>String(item.id)===String(actionId));
    if(!action||action.type!=="create_project"||action.status==="completed")return;
    if(!confirm("Abrir o assistente de criação com os dados sugeridos pela IA? Ainda poderás rever tudo antes de criar."))return;
    if(!openProjectWizard())return;
    projectWizardState.name=String(action.projectName||"Meu projecto").slice(0,80);
    projectWizardState.description=String(action.description||"").slice(0,500);
    projectWizardState.aiActionId=String(action.id);
    renderProjectWizardStep();
    aiPendingProjectCreation={conversationId:String(conversation.id),messageId:String(messageId),actionId:String(actionId)};
  }
  async function aiExecutePluginActionPhase8(messageId,actionId,scope){
    const projectScope=scope==="project";
    const permissions=aiGetPermissions(scope);
    const conversation=aiCurrentConversation(scope);
    const message=conversation.messages.find(item=>String(item.id)===String(messageId));
    const action=message?.pluginActions?.find(item=>String(item.id)===String(actionId));
    if(!action||action.status==="completed")return;
    if(action.type==="create_project"){aiStartProjectCreationFromAI(messageId,actionId,scope);return;}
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
        action.status="completed";action.updatedAt=new Date().toISOString();
        void window.luzaRecordAIActivity?.("project",project.id,"repository.branch.create","Branch "+String(action.branchName||"")+" criada.",{branchName:String(action.branchName||"")});
        toast("Branch criada.");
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
        action.status="completed";action.updatedAt=new Date().toISOString();
        void window.luzaRecordAIActivity?.("project",project.id,"repository.commit.create","Commit criado: "+String(action.message||"").slice(0,160),{message:String(action.message||"").slice(0,160)});
        toast("Commit criado.");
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
  document.addEventListener("click",event=>{
    const create=event.target.closest("[data-ai-create-project]");
    if(create){event.preventDefault();event.stopImmediatePropagation();
      aiStartProjectCreationFromAI(create.dataset.aiMessageId,create.dataset.aiCreateProject,create.dataset.aiScope||"global");}
  },true);
  document.addEventListener("luzacode:project-created",event=>{
    const pending=aiPendingProjectCreation;
    if(!pending||String(event.detail?.aiActionId||"")!==pending.actionId)return;
    const chat=aiConversations.find(item=>String(item.id)===pending.conversationId&&item.scopeKey==="global");
    const message=chat?.messages?.find(item=>String(item.id)===pending.messageId);
    const action=message?.pluginActions?.find(item=>String(item.id)===pending.actionId&&item.type==="create_project");
    if(!action)return;
    action.status="completed";action.projectId=String(event.detail?.projectId||"");
    action.projectName=String(event.detail?.name||action.projectName||"Projecto");
    action.updatedAt=new Date().toISOString();aiPendingProjectCreation=null;
    aiSaveState();aiRenderScope("global");
    void window.luzaRecordAIActivity?.("global","", "project.create",
      "Projecto "+action.projectName+" criado com assistência da IA.",{projectName:action.projectName,projectId:action.projectId});
  });

  /* Estado da área de Plugins actualiza-se sempre que for reaberta. */
  const oldScopeOpen=aiOpenScope;
  aiOpenScope=function(scope){
    oldScopeOpen(scope);
  };
})();