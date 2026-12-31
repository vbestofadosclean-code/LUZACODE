/* LUZACODE — Fase 4: Perfil profissional.
   Carregado antes de app.js; as funções abaixo usam as dependências globais do app
   apenas quando uma acção do utilizador ou o router as invoca. */
const PROFILE_PRIVATE_BUCKET="user-avatars";
const PROFILE_PUBLIC_BUCKET="profile-media";
const PROFILE_PRIVACY_DEFAULTS={
  profile:"private",display_name:"private",avatar:"private",cover:"private",
  bio:"private",programming_level:"private",technologies:"private",specialties:"private",
  goals:"private",links:"private",projects:"private"
};
const PROFILE_LEVEL_LABELS={beginner:"Iniciante",intermediate:"Intermédio",advanced:"Avançado",professional:"Profissional"};
const PROFILE_SELECT_FIELDS="id,display_name,username,bio,avatar_path,cover_path,programming_level,known_technologies,specialties,learning_goals,external_links,privacy_settings,featured_project_ids";
let professionalProfile={};
let professionalProfileSchemaReady=false;
let professionalProfileLoadedFor="";
let profilePublicMode=false;
let activePublicProfile=null;

function profileDefaults(){
  return {
    display_name:currentUser?.displayName||"",
    username:String(currentUser?.user_metadata?.username||""),
    bio:"",
    avatar_path:null,
    cover_path:null,
    programming_level:"",
    known_technologies:[],
    specialties:[],
    learning_goals:[],
    external_links:{},
    privacy_settings:{...PROFILE_PRIVACY_DEFAULTS},
    featured_project_ids:[]
  };
}
function profileNormalizeArray(value,maxItems=40){
  if(!Array.isArray(value))return [];
  return [...new Set(value.map(item=>String(item||"").trim().slice(0,80)).filter(Boolean))].slice(0,maxItems);
}
function profileNormalizeLinks(value){
  const source=value&&typeof value==="object"&&!Array.isArray(value)?value:{};
  const result={};
  for(const key of ["website","github","linkedin","portfolio"]){
    const raw=String(source[key]||"").trim().slice(0,300);
    if(raw)result[key]=raw;
  }
  return result;
}
function profileNormalize(raw,isPublic=false){
  const value=raw&&typeof raw==="object"?raw:{};
  return {
    ...profileDefaults(),
    ...value,
    display_name:String(value.display_name||(isPublic?"":currentUser?.displayName||"")),
    username:String(value.username||""),
    bio:String(value.bio||""),
    avatar_path:value.avatar_path||null,
    cover_path:value.cover_path||null,
    programming_level:String(value.programming_level||""),
    known_technologies:profileNormalizeArray(value.known_technologies),
    specialties:profileNormalizeArray(value.specialties),
    learning_goals:profileNormalizeArray(value.learning_goals),
    external_links:profileNormalizeLinks(value.external_links),
    privacy_settings:{...PROFILE_PRIVACY_DEFAULTS,...(value.privacy_settings&&typeof value.privacy_settings==="object"?value.privacy_settings:{})},
    featured_project_ids:Array.isArray(value.featured_project_ids)?[...new Set(value.featured_project_ids.map(String))]:[]
  };
}
function profileSetText(selector,value){
  const element=$(selector);
  if(element)element.textContent=String(value??"");
}
function profileSetImage(imageSelector,placeholderSelector,url){
  const image=$(imageSelector),placeholder=$(placeholderSelector);
  if(!image||!placeholder)return;
  if(url){
    image.src=url;
    image.hidden=false;
    placeholder.hidden=true;
  }else{
    image.removeAttribute("src");
    image.hidden=true;
    placeholder.hidden=false;
  }
}
function profileSafeUrl(value){
  const raw=String(value||"").trim();
  if(!raw)return "";
  try{
    const url=new URL(raw);
    if(!["https:","http:"].includes(url.protocol)||url.username||url.password)return "";
    return url.href;
  }catch(_){return "";}
}
function profileRenderChips(items,emptyText){
  const values=profileNormalizeArray(items);
  return values.length?values.map(item=>'<span class="profile-tag">'+escapeHtml(item)+'</span>').join(""):'<span class="profile-empty-inline">'+escapeHtml(emptyText)+'</span>';
}
function profileRenderGoals(items){
  const values=profileNormalizeArray(items);
  return values.length?values.map(item=>'<div class="profile-goal-item"><span class="profile-goal-mark">✓</span><span>'+escapeHtml(item)+'</span></div>').join(""):'<span class="profile-empty-inline">Ainda não foram definidos objectivos.</span>';
}
function profileRenderLinks(links){
  const names={website:"Website",github:"GitHub",linkedin:"LinkedIn",portfolio:"Portefólio"};
  const items=profileNormalizeLinks(links);
  const valid=Object.entries(items).map(([key,value])=>({key,url:profileSafeUrl(value)})).filter(item=>item.url);
  return valid.length?valid.map(item=>'<a class="profile-external-link" href="'+escapeHtml(item.url)+'" target="_blank" rel="noopener noreferrer"><span>'+escapeHtml(names[item.key])+'</span><span aria-hidden="true">↗</span></a>').join(""):'<span class="profile-empty-inline">Ainda não foram adicionados links.</span>';
}
function profileProjectStats(items){
  const all=Array.isArray(items)?items:[];
  const fav=all.filter(project=>!!project.favorite).length;
  const files=all.reduce((total,project)=>total+(Array.isArray(project.files)?project.files.length:0),0);
  const technologies=new Set(all.map(project=>String(project.lang||project.primary_language||"").trim()).filter(Boolean));
  return {projects:all.length,favorites:fav,files:files,technologies:technologies.size};
}
function profileRenderProjects(profile,isPublic){
  const target=$("#professionalProfileProjects");
  if(!target)return;
  if(isPublic){
    const items=Array.isArray(profile.projects)?profile.projects:[];
    $("#profileProjectsDescription").textContent="Projectos seleccionados para o portefólio público.";
    target.innerHTML=items.length?items.map(project=>
      '<article class="professional-profile-project-card"><div><strong>'+escapeHtml(project.name||"Projecto")+'</strong><p>'+escapeHtml(project.description||"Sem descrição.")+'</p><small>'+escapeHtml(project.primary_language||"Tecnologia não indicada")+'</small></div></article>'
    ).join(""):'<div class="profile-empty-inline">Este perfil ainda não tem projectos públicos.</div>';
    return;
  }
  $("#profileProjectsDescription").textContent="Escolhe os projectos que queres destacar no teu perfil público.";
  if(!projects.length){
    target.innerHTML='<div class="profile-empty-inline">Ainda não tens projectos. Cria o primeiro na área Projectos.</div>';
    return;
  }
  const selected=new Set(profile.featured_project_ids||[]);
  target.innerHTML=projects.slice(0,30).map(project=>
    '<article class="professional-profile-project-card"><div><strong>'+escapeHtml(project.name||"Projecto sem nome")+'</strong><p>'+escapeHtml(project.description||"Sem descrição.")+'</p><small>'+escapeHtml(project.lang||"HTML")+'</small></div><label class="profile-feature-toggle"><input type="checkbox" data-profile-feature-project="'+escapeHtml(String(project.id))+'" '+(selected.has(String(project.id))?"checked":"")+'><span>Destacar</span></label></article>'
  ).join("");
}
async function profileRefreshMediaUrls(profile,isPublic){
  const signed={avatar:"",cover:""};
  for(const field of ["avatar","cover"]){
    const path=profile[field+"_path"];
    if(!path)continue;
    try{
      if(isPublic){
        const response=supabaseClient.storage.from(PROFILE_PUBLIC_BUCKET).getPublicUrl(path);
        signed[field]=response?.data?.publicUrl||"";
      }else if(supabaseClient){
        const response=await supabaseClient.storage.from(PROFILE_PRIVATE_BUCKET).createSignedUrl(path,3600);
        if(!response.error)signed[field]=response.data?.signedUrl||"";
      }
    }catch(error){console.warn("Não foi possível apresentar a imagem do perfil:",error);}
  }
  if(profilePublicMode!==isPublic)return;
  const displayName=profile.display_name||profile.username||"LUZACODE";
  const initial=displayName.trim().charAt(0).toLocaleUpperCase("pt-PT")||"L";
  profileSetText("#professionalProfileAvatarInitials",initial);
  profileSetImage("#professionalProfileAvatarImage","#professionalProfileAvatarInitials",signed.avatar);
  const coverImage=$("#professionalProfileCoverImage");
  if(coverImage){
    if(signed.cover){coverImage.src=signed.cover;coverImage.hidden=false;}
    else{coverImage.removeAttribute("src");coverImage.hidden=true;}
  }
}
function profileRenderPrivacy(profile){
  const panel=$("#profilePrivacyPanel");
  if(!panel)return;
  const privacy={...PROFILE_PRIVACY_DEFAULTS,...(profile.privacy_settings||{})};
  panel.querySelectorAll("[data-profile-privacy]").forEach(input=>{
    const key=input.dataset.profilePrivacy;
    input.checked=privacy[key]==="public";
    if(key!=="profile")input.disabled=privacy.profile!=="public";
  });
}
function renderProfessionalProfile(){
  const profile=profilePublicMode?activePublicProfile:professionalProfile;
  if(!profile)return;
  const isPublic=profilePublicMode;
  const displayName=profile.display_name||profile.username||"Perfil LUZACODE";
  profileSetText("#professionalProfileDisplayName",displayName);
  profileSetText("#professionalProfileUsername",profile.username?"@"+profile.username:"Nome de utilizador por definir");
  profileSetText("#professionalProfileBio",profile.bio||"Adiciona uma breve apresentação ao teu perfil.");
  profileSetText("#professionalProfileLevel",PROFILE_LEVEL_LABELS[profile.programming_level]||"Não definido");
  $("#professionalProfileTechnologies").innerHTML=profileRenderChips(profile.known_technologies,"Ainda não foram adicionadas tecnologias.");
  $("#professionalProfileSpecialties").innerHTML=profileRenderChips(profile.specialties,"Adiciona as tuas especialidades.");
  $("#professionalProfileGoals").innerHTML=profileRenderGoals(profile.learning_goals);
  $("#professionalProfileLinks").innerHTML=profileRenderLinks(profile.external_links);
  const stats=profileProjectStats(isPublic?(profile.projects||[]):projects);
  profileSetText("#profileStatProjects",stats.projects);
  profileSetText("#profileStatFavorites",stats.favorites);
  profileSetText("#profileStatFiles",stats.files);
  profileSetText("#profileStatTechnologies",profileNormalizeArray(profile.known_technologies).length);
  const statsPanel=document.querySelector(".professional-profile-stats");
  if(statsPanel)statsPanel.classList.toggle("is-public",isPublic);
  const badge=$("#professionalProfileVisibilityBadge");
  if(badge){
    badge.textContent=isPublic?"Perfil público":(profile.privacy_settings?.profile==="public"?"Perfil público":"Perfil privado");
    badge.classList.toggle("is-public",isPublic||profile.privacy_settings?.profile==="public");
  }
  const edit=$("#profileEditBtn"),share=$("#profileShareBtn"),returnButton=$("#profileReturnOwnBtn"),privacy=$("#profilePrivacyPanel");
  if(edit)edit.hidden=isPublic;
  if(share)share.hidden=isPublic;
  if(returnButton)returnButton.hidden=!isPublic||!currentUser;
  if(privacy)privacy.hidden=isPublic;
  $("#profileAvatarChangeLabel").hidden=isPublic;
  $("#profileCoverChangeLabel").hidden=isPublic;
  profileRenderProjects(profile,isPublic);
  const allProjectsButton=document.querySelector("#profile .profile-card-heading [data-go=projects]");
  if(allProjectsButton)allProjectsButton.hidden=isPublic;
  if(!isPublic)profileRenderPrivacy(profile);
  void profileRefreshMediaUrls(profile,isPublic);
}
function profileShowStatus(message,isError=false){
  const element=$("#professionalProfileStatus");
  if(element){
    element.textContent=String(message||"");
    element.classList.toggle("is-error",!!isError);
    element.hidden=!message;
  }
}
function profileParseCsv(value,maxItems=40){
  return profileNormalizeArray(String(value||"").split(/[,;\n]/).map(item=>item.trim()).filter(Boolean).slice(0,maxItems),maxItems);
}
async function loadProfessionalProfile(){
  if(profilePublicMode&&activePublicProfile){renderProfessionalProfile();return;}
  const uid=currentUser?.uid||activeAccountId()||"";
  if(!uid){professionalProfile=profileNormalize({});renderProfessionalProfile();return;}
  const cached=readAccountJSON("luzacode_professional_profile",uid,{});
  if(!currentUser||!supabaseClient){
    professionalProfile=profileNormalize(cached);
    professionalProfileSchemaReady=false;
    professionalProfileLoadedFor=uid;
    renderProfessionalProfile();
    profileShowStatus(localOnlyMode?"Perfil guardado apenas neste dispositivo.":"Inicia sessão para guardar o teu perfil.");
    return;
  }
  if(professionalProfileLoadedFor===uid&&professionalProfileSchemaReady){renderProfessionalProfile();return;}
  profileShowStatus("A carregar o perfil…");
  try{
    const full=await supabaseClient.from("profiles").select(PROFILE_SELECT_FIELDS).eq("id",uid).maybeSingle();
    let data=full.data;
    if(full.error){
      const fallback=await supabaseClient.from("profiles").select("id,display_name,username,bio,avatar_path").eq("id",uid).maybeSingle();
      if(fallback.error)throw fallback.error;
      data=fallback.data;
      professionalProfileSchemaReady=false;
      profileShowStatus("O perfil básico está disponível. A sincronização dos campos profissionais aguarda a migração da Fase 4.");
    }else{
      professionalProfileSchemaReady=true;
      profileShowStatus("");
    }
    professionalProfile=profileNormalize(data||cached||{});
    professionalProfileLoadedFor=uid;
    if(professionalProfile.display_name)currentUser.displayName=professionalProfile.display_name;
    writeAccountJSON("luzacode_professional_profile",professionalProfile,uid);
    updateAccountUI();
    renderProfessionalProfile();
  }catch(error){
    console.error("Não foi possível carregar o perfil profissional:",error);
    professionalProfile=profileNormalize(cached);
    professionalProfileLoadedFor=uid;
    renderProfessionalProfile();
    profileShowStatus("Não foi possível sincronizar o perfil. Os dados guardados neste dispositivo foram mantidos.",true);
  }
}
async function loadPublicProfessionalProfile(username){
  const clean=String(username||"").trim().toLowerCase();
  if(!/^[a-z0-9._-]{3,24}$/.test(clean))throw new Error("O link do perfil não contém um nome de utilizador válido.");
  if(!supabaseClient)throw new Error("O serviço de perfis públicos não está disponível neste ambiente.");
  const {data,error}=await supabaseClient.rpc("get_public_profile",{p_username:clean});
  if(error)throw error;
  if(!data)throw new Error("Este perfil não existe ou ainda não está público.");
  profilePublicMode=true;
  activePublicProfile=profileNormalize(data,true);
  activePublicProfile.projects=Array.isArray(data.projects)?data.projects:[];
  renderProfessionalProfile();
  profileShowStatus("");
}
function profileOpenEditor(){
  if(profilePublicMode)return;
  const profile=professionalProfile;
  $("#profileEditDisplayName").value=profile.display_name||"";
  $("#profileEditUsername").value=profile.username||"";
  $("#profileEditBio").value=profile.bio||"";
  $("#profileEditLevel").value=profile.programming_level||"";
  $("#profileEditTechnologies").value=(profile.known_technologies||[]).join(", ");
  $("#profileEditSpecialties").value=(profile.specialties||[]).join(", ");
  $("#profileEditGoals").value=(profile.learning_goals||[]).join(", ");
  const links=profile.external_links||{};
  $("#profileEditWebsite").value=links.website||"";
  $("#profileEditGithub").value=links.github||"";
  $("#profileEditLinkedin").value=links.linkedin||"";
  $("#profileEditPortfolio").value=links.portfolio||"";
  $("#profileEditFeedback").textContent="";
  $("#profileEditModal").hidden=false;
  document.body.classList.add("provider-modal-open");
  $("#profileEditDisplayName").focus();
}
function profileCloseEditor(){
  $("#profileEditModal").hidden=true;
  document.body.classList.remove("provider-modal-open");
}
async function profileSaveEditor(event){
  event.preventDefault();
  const button=$("#profileEditSaveBtn");
  const feedback=$("#profileEditFeedback");
  const message=value=>{feedback.textContent=String(value||"");};
  const displayName=String($("#profileEditDisplayName").value||"").trim();
  const username=String($("#profileEditUsername").value||"").trim().toLowerCase();
  const bio=String($("#profileEditBio").value||"").trim();
  if(displayName.length<2||displayName.length>80){message("O nome de apresentação deve ter entre 2 e 80 caracteres.");return;}
  if(!/^[a-z0-9._-]{3,24}$/.test(username)){message("O nome de utilizador deve ter 3 a 24 caracteres e usar apenas letras, números, ponto, hífen ou underscore.");return;}
  if(bio.length>500){message("A biografia não pode ultrapassar 500 caracteres.");return;}
  const links={
    website:String($("#profileEditWebsite").value||"").trim(),
    github:String($("#profileEditGithub").value||"").trim(),
    linkedin:String($("#profileEditLinkedin").value||"").trim(),
    portfolio:String($("#profileEditPortfolio").value||"").trim()
  };
  for(const [key,value] of Object.entries(links)){
    if(value&&!profileSafeUrl(value)){message("O link "+key+" deve começar por https:// ou http:// e ser válido.");return;}
  }
  const payload={
    display_name:displayName,username,bio,
    programming_level:String($("#profileEditLevel").value||""),
    known_technologies:profileParseCsv($("#profileEditTechnologies").value),
    specialties:profileParseCsv($("#profileEditSpecialties").value),
    learning_goals:profileParseCsv($("#profileEditGoals").value),
    external_links:profileNormalizeLinks(links)
  };
  button.disabled=true;button.textContent="A guardar…";message("");
  try{
    if(currentUser&&supabaseClient){
      if(!professionalProfileSchemaReady)throw new Error("A migração do perfil profissional ainda não está activa na base de dados. Os campos foram preparados no código e precisam de ser publicados antes da sincronização.");
      const {data,error}=await supabaseClient.from("profiles").update(payload).eq("id",currentUser.uid).select(PROFILE_SELECT_FIELDS).single();
      if(error)throw error;
      professionalProfile=profileNormalize(data);
      currentUser.displayName=displayName;
      writeAccountJSON("luzacode_professional_profile",professionalProfile,currentUser.uid);
    }else if(localOnlyMode){
      professionalProfile=profileNormalize({...professionalProfile,...payload});
      writeAccountJSON("luzacode_professional_profile",professionalProfile,activeAccountId());
    }else throw new Error("Inicia sessão ou escolhe o modo local para editar o perfil.");
    profileCloseEditor();updateAccountUI();renderProfessionalProfile();
    profileShowStatus(currentUser?"Perfil guardado na tua conta.":"Perfil guardado apenas neste dispositivo.");
    toast("Perfil actualizado.");
  }catch(error){
    console.error("Erro ao guardar perfil:",error);
    const text=String(error?.message||"");
    message(/23505|duplicate key|profiles_username/i.test(text)?"Este nome de utilizador já está a ser utilizado. Escolhe outro.":text);
  }finally{button.disabled=false;button.textContent="Guardar perfil";}
}
async function profileCompressImage(file,kind){
  if(!file||!/^image\/(jpeg|png|webp|avif)$/i.test(file.type))throw new Error("Escolhe uma imagem JPEG, PNG, WebP ou AVIF.");
  if(file.size>12*1024*1024)throw new Error("A imagem original não pode ultrapassar 12 MB.");
  const objectUrl=URL.createObjectURL(file);
  try{
    const image=new Image();
    await new Promise((resolve,reject)=>{
      image.onload=resolve;image.onerror=()=>reject(new Error("Não foi possível abrir esta imagem."));image.src=objectUrl;
    });
    const max=kind==="avatar"?640:1800;
    const scale=Math.min(1,max/Math.max(image.naturalWidth,image.naturalHeight));
    const canvas=document.createElement("canvas");
    canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));
    canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
    const context=canvas.getContext("2d");
    if(!context)throw new Error("O navegador não conseguiu preparar a imagem.");
    context.drawImage(image,0,0,canvas.width,canvas.height);
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/webp",0.84));
    if(!blob)throw new Error("Não foi possível comprimir a imagem.");
    const extension=blob.type==="image/webp"?"webp":blob.type==="image/png"?"png":"jpg";
    if(blob.size>5*1024*1024)throw new Error("A imagem final deve ter no máximo 5 MB.");
    return {blob,extension,contentType:blob.type||"image/jpeg"};
  }finally{URL.revokeObjectURL(objectUrl);}
}
async function profileBlobToBase64(blob){
  const bytes=new Uint8Array(await blob.arrayBuffer());
  let binary="";
  for(let offset=0;offset<bytes.length;offset+=0x8000){
    binary+=String.fromCharCode.apply(null,bytes.subarray(offset,Math.min(bytes.length,offset+0x8000)));
  }
  return btoa(binary);
}
async function profilePublicMediaRequest(action,path,blob){
  if(!supabaseClient||!currentUser)throw new Error("Inicia sessão para actualizar a imagem pública.");
  const body={action,path};
  if(action==="upload"){
    if(!blob)throw new Error("A imagem pública não está disponível.");
    body.contentType=blob.type||"image/webp";
    body.data=await profileBlobToBase64(blob);
  }
  const {data,error}=await supabaseClient.functions.invoke("luzacode-profile-media",{body});
  if(error)throw error;
  if(!data||data.ok!==true)throw new Error(data?.error||"Não foi possível actualizar a imagem pública.");
  return data;
}
async function profileSyncPublicMedia(field,privacy){
  const path=professionalProfile[field+"_path"];
  if(!path||!supabaseClient)return;
  if(privacy.profile!=="public"||privacy[field]!=="public"){
    await profilePublicMediaRequest("delete",path);
    return;
  }
  const downloaded=await supabaseClient.storage.from(PROFILE_PRIVATE_BUCKET).download(path);
  if(downloaded.error)throw downloaded.error;
  await profilePublicMediaRequest("upload",path,downloaded.data);
}
async function profileSavePrivacy(input){
  if(profilePublicMode)return;
  const key=input.dataset.profilePrivacy;
  if(!key||!Object.prototype.hasOwnProperty.call(PROFILE_PRIVACY_DEFAULTS,key))return;
  const old={...PROFILE_PRIVACY_DEFAULTS,...professionalProfile.privacy_settings};
  const next={...old,[key]:input.checked?"public":"private"};
  if(key==="profile"&&next.profile!=="public"){next.avatar="private";next.cover="private";}
  if(currentUser&&supabaseClient&&!professionalProfileSchemaReady){input.checked=old[key]==="public";toast("A migração do perfil profissional ainda não está activa.");return;}
  input.disabled=true;
  try{
    if(currentUser&&supabaseClient){
      await profileSyncPublicMedia("avatar",next);
      await profileSyncPublicMedia("cover",next);
      const {data,error}=await supabaseClient.from("profiles").update({privacy_settings:next}).eq("id",currentUser.uid).select("privacy_settings").single();
      if(error)throw error;
      professionalProfile.privacy_settings={...PROFILE_PRIVACY_DEFAULTS,...data.privacy_settings};
    }else{
      professionalProfile.privacy_settings=next;
      writeAccountJSON("luzacode_professional_profile",professionalProfile,activeAccountId());
    }
    profileRenderPrivacy(professionalProfile);renderProfessionalProfile();
    profileShowStatus("As definições de privacidade foram guardadas.");
  }catch(error){
    console.error("Erro ao guardar privacidade do perfil:",error);
    professionalProfile.privacy_settings=old;profileRenderPrivacy(professionalProfile);
    toast("Não foi possível actualizar a privacidade: "+String(error.message||"tente novamente."));
  }finally{input.disabled=false;}
}
async function profileSaveFeaturedProjects(input){
  const projectId=String(input.dataset.profileFeatureProject||"");
  if(!projectId)return;
  const previous=[...(professionalProfile.featured_project_ids||[])];
  const next=new Set(previous);
  if(input.checked)next.add(projectId);else next.delete(projectId);
  const validIds=[...next].filter(id=>projects.some(project=>String(project.id)===id)).slice(0,20);
  if(currentUser&&supabaseClient){
    if(!professionalProfileSchemaReady){input.checked=previous.includes(projectId);toast("A migração do perfil profissional ainda não está activa.");return;}
    const {error}=await supabaseClient.from("profiles").update({featured_project_ids:validIds}).eq("id",currentUser.uid);
    if(error){input.checked=previous.includes(projectId);toast("Não foi possível guardar os projectos destacados.");return;}
  }
  professionalProfile.featured_project_ids=validIds;
  if(!currentUser)writeAccountJSON("luzacode_professional_profile",professionalProfile,activeAccountId());
  renderProfessionalProfile();
}
async function profileUploadImage(file,kind){
  if(!currentUser||!supabaseClient)throw new Error("O envio de fotografias exige uma sessão ligada ao Supabase. No modo local podes editar os restantes dados.");
  if(!professionalProfileSchemaReady)throw new Error("A migração do perfil profissional ainda não está activa.");
  profileShowStatus("A preparar a imagem…");
  const compressed=await profileCompressImage(file,kind);
  const path=currentUser.uid+"/profile/"+kind+"."+compressed.extension;
  const storage=supabaseClient.storage.from(PROFILE_PRIVATE_BUCKET);
  const upload=await storage.upload(path,compressed.blob,{upsert:true,contentType:compressed.contentType,cacheControl:"3600"});
  if(upload.error)throw upload.error;
  const column=kind==="avatar"?"avatar_path":"cover_path";
  const previous=professionalProfile[column];
  const update=await supabaseClient.from("profiles").update({[column]:path}).eq("id",currentUser.uid);
  if(update.error){await storage.remove([path]).catch(()=>{});throw update.error;}
  professionalProfile[column]=path;
  if(previous&&previous!==path)await storage.remove([previous]).catch(()=>{});
  try{await profileSyncPublicMedia(kind,professionalProfile.privacy_settings||PROFILE_PRIVACY_DEFAULTS);}
  catch(error){console.warn("A cópia pública da imagem não foi actualizada:",error);profileShowStatus("A imagem privada foi guardada. A cópia pública não foi actualizada; confirma a configuração de Storage.");}
  writeAccountJSON("luzacode_professional_profile",professionalProfile,currentUser.uid);
  renderProfessionalProfile();
  profileShowStatus(kind==="avatar"?"Fotografia actualizada.":"Imagem de capa actualizada.");
}
async function profileRemoveImage(kind){
  if(!currentUser||!supabaseClient)throw new Error("Inicia sessão para remover esta imagem.");
  if(!professionalProfileSchemaReady)throw new Error("A migração do perfil profissional ainda não está activa.");
  const column=kind==="avatar"?"avatar_path":"cover_path";
  const path=professionalProfile[column];
  if(!path)return;
  await profilePublicMediaRequest("delete",path);
  const update=await supabaseClient.from("profiles").update({[column]:null}).eq("id",currentUser.uid);
  if(update.error)throw update.error;
  await supabaseClient.storage.from(PROFILE_PRIVATE_BUCKET).remove([path]).catch(()=>{});
  professionalProfile[column]=null;
  writeAccountJSON("luzacode_professional_profile",professionalProfile,currentUser.uid);
  renderProfessionalProfile();toast(kind==="avatar"?"Fotografia removida.":"Imagem de capa removida.");
}
async function profileCopyPublicLink(){
  if(profilePublicMode||!professionalProfile.username){toast("Define primeiro o teu nome de utilizador.");return;}
  if(!currentUser||!supabaseClient||!professionalProfileSchemaReady){toast("A partilha do perfil exige uma sessão ligada e a migração do perfil activa.");return;}
  if(professionalProfile.privacy_settings?.profile!=="public"){toast("Torna o teu perfil público antes de copiares o link.");return;}
  const url=window.location.origin+window.location.pathname+"?profile="+encodeURIComponent(professionalProfile.username);
  try{
    if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(url);
    else{
      const field=document.createElement("textarea");field.value=url;field.style.position="fixed";field.style.opacity="0";
      document.body.appendChild(field);field.select();document.execCommand("copy");field.remove();
    }
    toast("Link do perfil copiado.");
  }catch(_){toast("Não foi possível copiar o link neste navegador.");}
}
async function profileBackToOwn(){
  profilePublicMode=false;activePublicProfile=null;
  const url=new URL(window.location.href);url.searchParams.delete("profile");
  window.history.replaceState({},document.title,url.pathname+url.search+url.hash);
  await loadProfessionalProfile();showPage("profile");
}
document.addEventListener("click",event=>{
  if(event.target.closest("#profileEditBtn")){profileOpenEditor();return;}
  if(event.target.closest("#profileShareBtn")){void profileCopyPublicLink();return;}
  if(event.target.closest("#profileReturnOwnBtn")){void profileBackToOwn();return;}
  if(event.target.closest("[data-close-profile-modal]")){profileCloseEditor();return;}
  const removeButton=event.target.closest("[data-profile-remove-image]");
  if(removeButton)void profileRemoveImage(removeButton.dataset.profileRemoveImage).catch(error=>profileShowStatus(error.message||"Não foi possível remover a imagem.",true));
});
document.addEventListener("submit",event=>{
  if(event.target?.id==="profileEditForm")void profileSaveEditor(event);
});
document.addEventListener("change",event=>{
  if(event.target?.id==="profileAvatarInput"||event.target?.id==="profileCoverInput"){
    const file=event.target.files?.[0];if(!file)return;
    const kind=event.target.id==="profileAvatarInput"?"avatar":"cover";
    void profileUploadImage(file,kind).catch(error=>profileShowStatus(error.message||"Não foi possível guardar a imagem.",true));
    event.target.value="";
    return;
  }
  const privacyInput=event.target.closest("[data-profile-privacy]");
  if(privacyInput){void profileSavePrivacy(privacyInput);return;}
  const projectInput=event.target.closest("[data-profile-feature-project]");
  if(projectInput)void profileSaveFeaturedProjects(projectInput);
});
document.addEventListener("keydown",event=>{
  if(event.key==="Escape"&&!$("#profileEditModal")?.hidden)profileCloseEditor();
});
