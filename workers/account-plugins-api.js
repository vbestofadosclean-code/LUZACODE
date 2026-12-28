const FIREBASE_PROJECT_ID = "luzacode-5ed59";
const encoder = new TextEncoder();
const decoder = new TextDecoder();
const PROVIDERS = {
  supabase:{category:"database",label:"Supabase"},
  firebase:{category:"database",label:"Firebase"},
  neon:{category:"database",label:"Neon"},
  mongodb:{category:"database",label:"MongoDB Atlas"},
  cloudflare:{category:"deploy",label:"Cloudflare Pages"},
  netlify:{category:"deploy",label:"Netlify"},
  vercel:{category:"deploy",label:"Vercel"},
  render:{category:"deploy",label:"Render"}
};
let jwksCache=null,jwksCachedAt=0;

function json(data,status=200,headers={}) {
  return new Response(JSON.stringify(data),{status,headers:{
    "content-type":"application/json; charset=utf-8",
    "cache-control":"no-store","x-content-type-options":"nosniff",...headers
  }});
}
function corsHeaders(request) {
  const origin=request.headers.get("Origin")||"";
  const allowed=origin.endsWith(".luzacode-preview.pages.dev")||origin==="https://luzacode.pages.dev";
  if(!origin||!allowed)return {Vary:"Origin"};
  return {"Access-Control-Allow-Origin":origin,"Access-Control-Allow-Methods":"GET, POST, DELETE, OPTIONS",
    "Access-Control-Allow-Headers":"Authorization, Content-Type","Access-Control-Max-Age":"600",Vary:"Origin"};
}
function b64url(bytes) {
  let raw="";for(const byte of bytes)raw+=String.fromCharCode(byte);
  return btoa(raw).replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_");
}
function fromB64(value) {
  const s=String(value),padded=s.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-s.length%4)%4);
  const raw=atob(padded);return Uint8Array.from(raw,char=>char.charCodeAt(0));
}
function decodeJwtPart(value){return JSON.parse(decoder.decode(fromB64(value)));}
function safeText(value,max=200){return String(value??"").replace(/\u0000/g,"").trim().slice(0,max);}
function randomId(){return crypto.randomUUID();}

async function getFirebaseJwks(){
  if(jwksCache&&Date.now()-jwksCachedAt<45*60*1000)return jwksCache;
  const response=await fetch("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com",
    {headers:{accept:"application/json"},signal:AbortSignal.timeout(10000)});
  if(!response.ok)throw new Error("Não foi possível validar a sessão do LUZACODE.");
  const data=await response.json();if(!Array.isArray(data.keys))throw new Error("Não foi possível validar a sessão do LUZACODE.");
  jwksCache=data.keys;jwksCachedAt=Date.now();return jwksCache;
}
async function verifyFirebaseToken(request){
  const header=request.headers.get("Authorization")||"",token=header.startsWith("Bearer ")?header.slice(7).trim():"";
  if(!token||token.length>5000)throw new Error("Inicie sessão novamente no LUZACODE.");
  const pieces=token.split(".");if(pieces.length!==3)throw new Error("A sessão da conta não é válida.");
  const jwtHeader=decodeJwtPart(pieces[0]),claims=decodeJwtPart(pieces[1]),now=Math.floor(Date.now()/1000);
  if(jwtHeader.alg!=="RS256"||!jwtHeader.kid||claims.aud!==FIREBASE_PROJECT_ID||
    claims.iss!=="https://securetoken.google.com/"+FIREBASE_PROJECT_ID||!claims.sub||claims.sub.length>128||
    !claims.exp||claims.exp<now-30||!claims.iat||claims.iat>now+60||!claims.auth_time||claims.auth_time>now+60)
    throw new Error("A sessão expirou. Entre novamente no LUZACODE.");
  const jwks=await getFirebaseJwks(),jwk=jwks.find(item=>item.kid===jwtHeader.kid);
  if(!jwk){jwksCache=null;throw new Error("A chave de sessão mudou. Entre novamente no LUZACODE.");}
  const key=await crypto.subtle.importKey("jwk",jwk,{name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"},false,["verify"]);
  const valid=await crypto.subtle.verify("RSASSA-PKCS1-v1_5",key,fromB64(pieces[2]),encoder.encode(pieces[0]+"."+pieces[1]));
  if(!valid)throw new Error("A sessão da conta não é válida.");
  return claims.sub;
}

function validateCredentialShape(provider,input){
  if(!input||typeof input!=="object"||Array.isArray(input))throw new Error("Preencha os dados de ligação.");
  const c={};
  const take=(name,max=8000,required=true)=>{
    const value=safeText(input[name],max);
    if(required&&!value)throw new Error("Falta preencher um campo obrigatório da ligação.");
    if(value)c[name]=value;
  };
  if(provider==="supabase")take("accessToken",6000);
  else if(provider==="firebase"){
    take("serviceAccountJson",12000);
    let account;try{account=JSON.parse(c.serviceAccountJson);}catch{throw new Error("O JSON da conta de serviço Firebase não é válido.");}
    if(!account||account.type!=="service_account"||!account.client_email||!account.private_key||!account.token_uri)
      throw new Error("O JSON deve ser uma conta de serviço Google válida.");
    if(!String(account.token_uri).startsWith("https://oauth2.googleapis.com/"))
      throw new Error("O endereço de autenticação da conta Firebase não é permitido.");
  }else if(provider==="neon"){take("apiKey",6000);take("orgId",200,false);}
  else if(provider==="mongodb"){take("clientId",500);take("clientSecret",3000);}
  else if(provider==="cloudflare"){
    take("apiToken",6000);take("accountId",100);
    if(!/^[a-f0-9]{32}$/i.test(c.accountId))throw new Error("O ID da conta Cloudflare não tem o formato esperado.");
  }else if(provider==="netlify"||provider==="vercel"){
    take("accessToken",6000);if(provider==="vercel")take("teamId",200,false);
  }else if(provider==="render")take("apiKey",6000);
  return c;
}
async function requestJson(url,options={}){
  const response=await fetch(url,{...options,signal:AbortSignal.timeout(15000),
    headers:{accept:"application/json",...(options.headers||{})}});
  const data=await response.json().catch(()=>({}));
  if(!response.ok){
    if(response.status===401||response.status===403)throw new Error("O serviço recusou a autenticação ou as permissões fornecidas.");
    if(response.status===429)throw new Error("O serviço limitou temporariamente as tentativas. Tente novamente mais tarde.");
    if(response.status>=500)throw new Error("O serviço externo está temporariamente indisponível.");
    throw new Error("Não foi possível validar esta ligação. Verifique as permissões e os dados informados.");
  }
  return data;
}
async function googleServiceAccountToken(raw){
  const account=JSON.parse(raw);
  const pem=String(account.private_key).replace(/-----BEGIN PRIVATE KEY-----|-----END PRIVATE KEY-----|\s/g,"");
  const privateKey=await crypto.subtle.importKey("pkcs8",fromB64(pem),{name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"},false,["sign"]);
  const now=Math.floor(Date.now()/1000);
  const header=b64url(encoder.encode(JSON.stringify({alg:"RS256",typ:"JWT"})));
  const payload=b64url(encoder.encode(JSON.stringify({iss:account.client_email,
    scope:"https://www.googleapis.com/auth/cloud-platform",aud:account.token_uri,iat:now,exp:now+300})));
  const input=header+"."+payload;
  const signature=await crypto.subtle.sign("RSASSA-PKCS1-v1_5",privateKey,encoder.encode(input));
  const assertion=input+"."+b64url(new Uint8Array(signature));
  const form=new URLSearchParams({grant_type:"urn:ietf:params:oauth:grant-type:jwt-bearer",assertion});
  const data=await requestJson(account.token_uri,{method:"POST",
    headers:{"content-type":"application/x-www-form-urlencoded"},body:form});
  if(!data.access_token)throw new Error("A conta de serviço Firebase não devolveu autorização.");
  return data.access_token;
}
async function mongoServiceAccountToken(clientId,clientSecret){
  const form=new URLSearchParams({grant_type:"client_credentials"});
  const data=await requestJson("https://cloud.mongodb.com/api/oauth/token",{method:"POST",
    headers:{authorization:"Basic "+btoa(clientId+":"+clientSecret),"content-type":"application/x-www-form-urlencoded"},body:form});
  if(!data.access_token)throw new Error("A conta MongoDB Atlas não devolveu autorização.");
  return data.access_token;
}
async function verifyProvider(provider,c){
  if(provider==="supabase"){
    const data=await requestJson("https://api.supabase.com/v1/projects",{headers:{authorization:"Bearer "+c.accessToken}});
    const items=Array.isArray(data)?data:(Array.isArray(data.projects)?data.projects:[]);
    return {accountName:"Conta Supabase",resourceCount:items.length};
  }
  if(provider==="firebase"){
    const token=await googleServiceAccountToken(c.serviceAccountJson);
    const data=await requestJson("https://firebase.googleapis.com/v1beta1/projects?pageSize=5",{headers:{authorization:"Bearer "+token}});
    return {accountName:"Google Cloud / Firebase",resourceCount:Array.isArray(data.results)?data.results.length:0};
  }
  if(provider==="neon"){
    const url=new URL("https://console.neon.tech/api/v2/projects");url.searchParams.set("limit","1");
    if(c.orgId)url.searchParams.set("org_id",c.orgId);
    const data=await requestJson(url.toString(),{headers:{authorization:"Bearer "+c.apiKey}});
    return {accountName:"Conta Neon",resourceCount:Array.isArray(data.projects)?data.projects.length:0};
  }
  if(provider==="mongodb"){
    const token=await mongoServiceAccountToken(c.clientId,c.clientSecret);
    const data=await requestJson("https://cloud.mongodb.com/api/atlas/v2/orgs?itemsPerPage=1",
      {headers:{authorization:"Bearer "+token,accept:"application/vnd.atlas.2025-03-12+json"}});
    return {accountName:"MongoDB Atlas",resourceCount:Array.isArray(data.results)?data.results.length:0};
  }
  if(provider==="cloudflare"){
    const data=await requestJson("https://api.cloudflare.com/client/v4/accounts/"+encodeURIComponent(c.accountId)+"/pages/projects?per_page=1",
      {headers:{authorization:"Bearer "+c.apiToken}});
    return {accountName:"Conta Cloudflare",accountId:c.accountId,resourceCount:Array.isArray(data.result)?data.result.length:0};
  }
  if(provider==="netlify"){
    const data=await requestJson("https://api.netlify.com/api/v1/user",{headers:{authorization:"Bearer "+c.accessToken}});
    return {accountName:safeText(data.full_name||data.email||data.slug||"Conta Netlify",160)};
  }
  if(provider==="vercel"){
    const url=new URL("https://api.vercel.com/v2/user");if(c.teamId)url.searchParams.set("teamId",c.teamId);
    const data=await requestJson(url.toString(),{headers:{authorization:"Bearer "+c.accessToken}});
    return {accountName:safeText(data.user?.name||data.user?.username||"Conta Vercel",160)};
  }
  if(provider==="render"){
    const data=await requestJson("https://api.render.com/v1/owners?limit=1",{headers:{authorization:"Bearer "+c.apiKey}});
    const owners=Array.isArray(data)?data:[],first=owners[0]?.owner||owners[0]||{};
    return {accountName:safeText(first.name||first.email||"Conta Render",160),resourceCount:owners.length};
  }
  throw new Error("Fornecedor não disponível.");
}
async function getEncryptionKey(env){
  const rawValue=safeText(env.PLUGIN_ENCRYPTION_KEY,200);if(!rawValue)throw new Error("O armazenamento seguro ainda não está configurado.");
  const raw=fromB64(rawValue);if(raw.length!==32)throw new Error("A configuração de segurança do servidor é inválida.");
  return crypto.subtle.importKey("raw",raw,"AES-GCM",false,["encrypt","decrypt"]);
}
async function encryptCredentials(env,credentials){
  const key=await getEncryptionKey(env),iv=crypto.getRandomValues(new Uint8Array(12));
  const encrypted=await crypto.subtle.encrypt({name:"AES-GCM",iv},key,encoder.encode(JSON.stringify(credentials)));
  return {iv:b64url(iv),ciphertext:b64url(new Uint8Array(encrypted))};
}
async function decryptCredentials(env,ciphertext,ivValue){
  const key=await getEncryptionKey(env);
  const plain=await crypto.subtle.decrypt({name:"AES-GCM",iv:fromB64(ivValue)},key,fromB64(ciphertext));
  return JSON.parse(decoder.decode(plain));
}
async function loadConnectionCredentials(env,userId,provider){
  const row=await env.DB.prepare("SELECT credentials_ciphertext,credentials_iv,status FROM account_plugin_connections WHERE user_id=? AND provider=?")
    .bind(userId,provider).first();
  if(!row||row.status!=="connected")throw new Error("Este serviço ainda não está conectado à conta.");
  return decryptCredentials(env,row.credentials_ciphertext,row.credentials_iv);
}
async function listProviderResources(provider,c){
  let items=[];
  if(provider==="supabase"){
    const data=await requestJson("https://api.supabase.com/v1/projects",{headers:{authorization:"Bearer "+c.accessToken}});
    items=(Array.isArray(data)?data:data.projects||[]).map(x=>({id:safeText(x.id,100),name:safeText(x.name,120),region:safeText(x.region,80),status:safeText(x.status,40)}));
  }else if(provider==="firebase"){
    const token=await googleServiceAccountToken(c.serviceAccountJson);
    const data=await requestJson("https://firebase.googleapis.com/v1beta1/projects?pageSize=100",{headers:{authorization:"Bearer "+token}});
    items=(Array.isArray(data.results)?data.results:[]).map(x=>({id:safeText(x.projectId,120),name:safeText(x.displayName||x.projectId,120),number:safeText(x.projectNumber,40),state:safeText(x.state,40)}));
  }else if(provider==="neon"){
    const url=new URL("https://console.neon.tech/api/v2/projects");url.searchParams.set("limit","20");
    if(c.orgId)url.searchParams.set("org_id",c.orgId);
    const data=await requestJson(url.toString(),{headers:{authorization:"Bearer "+c.apiKey}});
    items=(Array.isArray(data.projects)?data.projects:[]).map(x=>({id:safeText(x.id,100),name:safeText(x.name,120),region:safeText(x.region_id||x.region?.id,80)}));
  }else if(provider==="mongodb"){
    const token=await mongoServiceAccountToken(c.clientId,c.clientSecret);
    const data=await requestJson("https://cloud.mongodb.com/api/atlas/v2/orgs?itemsPerPage=20",
      {headers:{authorization:"Bearer "+token,accept:"application/vnd.atlas.2025-03-12+json"}});
    items=(Array.isArray(data.results)?data.results:[]).map(x=>({id:safeText(x.id,100),name:safeText(x.name,120)}));
  }else if(provider==="cloudflare"){
    const data=await requestJson("https://api.cloudflare.com/client/v4/accounts/"+encodeURIComponent(c.accountId)+"/pages/projects?per_page=20",
      {headers:{authorization:"Bearer "+c.apiToken}});
    items=(Array.isArray(data.result)?data.result:[]).map(x=>({id:safeText(x.id||x.name,100),name:safeText(x.name,120),subdomain:safeText(x.subdomain,160),productionBranch:safeText(x.production_branch,100)}));
  }else if(provider==="netlify"){
    const data=await requestJson("https://api.netlify.com/api/v1/sites?per_page=20",{headers:{authorization:"Bearer "+c.accessToken}});
    items=(Array.isArray(data)?data:[]).map(x=>({id:safeText(x.id,100),name:safeText(x.name,120),url:safeText(x.ssl_url||x.url,200),state:safeText(x.state,40)}));
  }else if(provider==="vercel"){
    const url=new URL("https://api.vercel.com/v9/projects");url.searchParams.set("limit","20");
    if(c.teamId)url.searchParams.set("teamId",c.teamId);
    const data=await requestJson(url.toString(),{headers:{authorization:"Bearer "+c.accessToken}});
    items=(Array.isArray(data.projects)?data.projects:[]).map(x=>({id:safeText(x.id,100),name:safeText(x.name,120),framework:safeText(x.framework,60),updatedAt:safeText(x.updatedAt,50)}));
  }else if(provider==="render"){
    const data=await requestJson("https://api.render.com/v1/services?limit=20",{headers:{authorization:"Bearer "+c.apiKey}});
    items=(Array.isArray(data)?data:[]).map(entry=>{
      const x=entry.service||entry;
      return {id:safeText(x.id,100),name:safeText(x.name,120),type:safeText(x.type,60),suspended:safeText(x.suspended,30)};
    });
  }
  return items.filter(item=>item.id||item.name).slice(0,100);
}
async function audit(env,userId,provider,action,outcome){
  await env.DB.prepare("INSERT INTO account_plugin_audit_log (id,user_id,provider,action,outcome,created_at) VALUES (?,?,?,?,?,?)")
    .bind(randomId(),userId,provider,action,outcome,new Date().toISOString()).run();
}
async function listConnections(env,userId){
  const rows=await env.DB.prepare("SELECT provider,category,metadata_json,status,verified_at,updated_at FROM account_plugin_connections WHERE user_id=? ORDER BY category,provider")
    .bind(userId).all();
  return (rows.results||[]).map(row=>({provider:row.provider,category:row.category,
    metadata:JSON.parse(row.metadata_json||"{}"),status:row.status,verifiedAt:row.verified_at,updatedAt:row.updated_at}));
}
async function saveConnection(request,env,userId){
  const body=await request.json().catch(()=>null),provider=safeText(body?.provider,24).toLowerCase();
  if(!PROVIDERS[provider])return json({error:"Fornecedor não reconhecido."},400);
  const credentials=validateCredentialShape(provider,body?.credentials);
  let metadata;
  try{metadata=await verifyProvider(provider,credentials);}
  catch(error){
    await audit(env,userId,provider,"connect","failed");
    return json({error:safeText(error?.message,240)||"Não foi possível validar a ligação."},422);
  }
  const encrypted=await encryptCredentials(env,credentials),now=new Date().toISOString(),category=PROVIDERS[provider].category;
  const sql="INSERT INTO account_plugin_connections (user_id,provider,category,credentials_ciphertext,credentials_iv,metadata_json,status,verified_at,created_at,updated_at) "+
    "VALUES (?,?,?,?,?,?,'connected',?,?,?) ON CONFLICT(user_id,provider) DO UPDATE SET "+
    "category=excluded.category,credentials_ciphertext=excluded.credentials_ciphertext,credentials_iv=excluded.credentials_iv,"+
    "metadata_json=excluded.metadata_json,status='connected',verified_at=excluded.verified_at,updated_at=excluded.updated_at";
  await env.DB.prepare(sql).bind(userId,provider,category,encrypted.ciphertext,encrypted.iv,JSON.stringify(metadata),now,now,now).run();
  await audit(env,userId,provider,"connect","verified");
  return json({connection:{provider,category,metadata,status:"connected",verifiedAt:now}});
}
async function deleteConnection(env,userId,provider){
  if(!PROVIDERS[provider])return json({error:"Fornecedor não reconhecido."},400);
  await env.DB.prepare("DELETE FROM account_plugin_connections WHERE user_id=? AND provider=?").bind(userId,provider).run();
  await audit(env,userId,provider,"disconnect","completed");
  return json({disconnected:true,provider});
}
export default {
  async fetch(request,env){
    const cors=corsHeaders(request);
    if(request.method==="OPTIONS")return new Response(null,{status:204,headers:cors});
    const url=new URL(request.url);
    if(url.pathname==="/health"&&request.method==="GET")return json({status:"ok",connectionsEnabled:!!env.DB&&!!env.PLUGIN_ENCRYPTION_KEY},200,cors);
    if(request.headers.get("Origin")&&!cors["Access-Control-Allow-Origin"])return json({error:"Origem não autorizada."},403,cors);
    try{
      if(!env.DB)return json({error:"A base de dados de Plugins não está ligada."},503,cors);
      const userId=await verifyFirebaseToken(request);
      if(url.pathname==="/api/connections"&&request.method==="GET")
        return json({connections:await listConnections(env,userId)},200,cors);
      if(url.pathname==="/api/connections"&&request.method==="POST"){
        const response=await saveConnection(request,env,userId),headers=new Headers(response.headers);
        for(const [key,value] of Object.entries(cors))headers.set(key,value);
        return new Response(response.body,{status:response.status,headers});
      }
      if(url.pathname.startsWith("/api/connections/")&&url.pathname.endsWith("/resources")&&request.method==="GET"){
        const provider=decodeURIComponent(url.pathname.split("/")[3]||"").toLowerCase();
        if(!PROVIDERS[provider])return json({error:"Fornecedor não reconhecido."},400,cors);
        const credentials=await loadConnectionCredentials(env,userId,provider);
        const resources=await listProviderResources(provider,credentials);
        await audit(env,userId,provider,"list_resources","completed");
        return json({provider,resources},200,cors);
      }
      if(url.pathname.startsWith("/api/connections/")&&request.method==="DELETE"){
        const provider=decodeURIComponent(url.pathname.split("/").pop()||"").toLowerCase();
        const response=await deleteConnection(env,userId,provider),headers=new Headers(response.headers);
        for(const [key,value] of Object.entries(cors))headers.set(key,value);
        return new Response(response.body,{status:response.status,headers});
      }
      return json({error:"Endpoint não encontrado."},404,cors);
    }catch(error){
      const message=safeText(error?.message,240)||"Não foi possível concluir a operação.";
      const status=/Inicie sessão|sessão expirou|sessão da conta|chave de sessão/i.test(message)?401:500;
      return json({error:message},status,cors);
    }
  }
};
