(function(){
  "use strict";
  const SUPPORTED=new Set(["astro-site","sveltekit-site","react-vite","vue-vite","nextjs-app","expo-mobile","phaser-game","playcanvas-game"]);
  function apiBase(){
    const value=String(window.LUZA_RUNTIME_API_URL||"").trim().replace(/\/+$/,"");
    if(!value)return "";
    try{const url=new URL(value);return url.protocol==="https:"?url.origin:"";}catch{return "";}
  }
  function pathOf(project,node){
    const names=[String(node.name||"")];let parent=node.parentId||null;const seen=new Set();
    while(parent&&!seen.has(String(parent))){
      seen.add(String(parent));
      const folder=(project.folders||[]).find(item=>String(item.id)===String(parent));
      if(!folder)break;
      names.unshift(String(folder.name||""));parent=folder.parentId||null;
    }
    return names.join("/");
  }
  async function request(action,body,token){
    const base=apiBase();
    if(!base)throw new Error("LUZA_RUNTIME_API_URL não está configurado com o endereço HTTPS do Worker.");
    const response=await fetch(base+"/api/runtime/"+action,{
      method:"POST",
      headers:{"Content-Type":"application/json","Authorization":"Bearer "+token},
      body:JSON.stringify(body),
      cache:"no-store",
      credentials:"omit"
    });
    let data={};
    try{data=await response.json();}catch{}
    if(!response.ok)throw new Error(data.error||("O runtime respondeu com HTTP "+response.status+"."));
    return data;
  }
  function serialize(project){
    if(!project||!Array.isArray(project.files))throw new Error("O projecto não contém ficheiros.");
    return project.files.map(file=>({
      path:pathOf(project,file),
      encoding:file.binary?"base64":"utf8",
      content:String(file.content||"")
    }));
  }
  window.LuzaRuntimeClient={
    isConfigured:()=>!!apiBase(),
    start:async(project,projectId,token)=>{
      const templateId=String(project?.templateId||"");
      if(!SUPPORTED.has(templateId))throw new Error("Este modelo ainda não tem um runtime compatível.");
      const files=serialize(project);
      if(files.some(file=>!file.path))throw new Error("Existe um ficheiro sem caminho válido.");
      return request("start",{projectId:String(projectId),templateId,files},token);
    },
    build:(projectId,token,revision)=>request("build",{projectId:String(projectId),projectRevision:String(revision||"")},token),
    stop:(projectId,token)=>request("stop",{projectId:String(projectId)},token)
  };
})();