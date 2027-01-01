import { connect } from "cloudflare:sockets";

const encoder = new TextEncoder();
const decoder = new TextDecoder();
const LEGACY_FIREBASE_PROVIDER_PROJECT_ID = "luzacode-5ed59";
let mongoRequestId = 1;

function corsHeaders(request){
  const origin=request.headers.get("Origin")||"";
  const headers={"Vary":"Origin","Access-Control-Allow-Methods":"GET, POST, OPTIONS","Access-Control-Allow-Headers":"Authorization, Content-Type","Access-Control-Max-Age":"86400"};
  if(!origin)return headers;
  try{
    const parsed=new URL(origin),host=parsed.hostname.toLowerCase();
    const trusted=parsed.protocol==="https:"&&!parsed.port&&(host==="luzacode-preview.pages.dev"||host.endsWith(".luzacode-preview.pages.dev"));
    if(trusted)headers["Access-Control-Allow-Origin"]=origin;
  }catch(_){}
  return headers;
}
function json(value,status=200,headers={}){
  return new Response(JSON.stringify(value),{status,headers:{...headers,"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"}});
}
function bytesToB64(value){
  const bytes=value instanceof Uint8Array?value:new Uint8Array(value||[]);
  let binary="";
  for(let offset=0;offset<bytes.length;offset+=0x8000)binary+=String.fromCharCode.apply(null,bytes.subarray(offset,Math.min(offset+0x8000,bytes.length)));
  return btoa(binary);
}
function b64urlToBytes(value){
  let encoded=String(value||"").trim();
  if(!/^[A-Za-z0-9+/_-]*={0,2}$/.test(encoded))throw new Error("Conteúdo Base64 inválido.");
  encoded=encoded.replace(/-/g,"+").replace(/_/g,"/").replace(/=+$/g,"");
  if(encoded.length%4===1)throw new Error("Conteúdo Base64 inválido.");
  encoded+="=".repeat((4-encoded.length%4)%4);
  const binary=atob(encoded),bytes=new Uint8Array(binary.length);
  for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
  return bytes;
}
function decodeJwtPart(value){
  if(typeof value!=="string"||!value||value.length>8192)throw new Error("A chave JWT do fornecedor não é válida.");
  let payload;
  try{payload=JSON.parse(decoder.decode(b64urlToBytes(value)));}catch(_){throw new Error("A chave JWT do fornecedor não contém um payload válido.");}
  if(!payload||typeof payload!=="object"||Array.isArray(payload))throw new Error("O payload JWT do fornecedor não é válido.");
  return payload;
}

function supabaseAuthConfig(env){
  const base=String(env?.SUPABASE_URL||"").trim().replace(/\/+$/,"");
  const key=String(env?.SUPABASE_PUBLISHABLE_KEY||"").trim();
  if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(base)||!key.startsWith("sb_publishable_"))
    throw new Error("A autenticação Supabase deste serviço ainda não está configurada.");
  return {base:base,key:key};
}
async function verifySupabaseToken(request,env){
  const header=request.headers.get("Authorization")||"";
  const token=header.startsWith("Bearer ")?header.slice(7).trim():"";
  if(!token||token.length>8192)throw new Error("Inicie sessão novamente no LUZACODE.");
  const config=supabaseAuthConfig(env);
  let response;
  try{
    response=await fetch(config.base+"/auth/v1/user",{
      method:"GET",headers:{"apikey":config.key,"Authorization":"Bearer "+token,"Accept":"application/json"},
      signal:AbortSignal.timeout(10000)
    });
  }catch(_){throw new Error("O serviço de autenticação Supabase não respondeu.");}
  if(response.status===401||response.status===403)throw new Error("A sessão expirou ou não é válida. Entre novamente no LUZACODE.");
  if(!response.ok)throw new Error("Não foi possível validar a sessão no Supabase.");
  const user=await response.json().catch(()=>null),uid=String(user?.id||"");
  if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(uid))
    throw new Error("A resposta de autenticação do Supabase não contém uma conta válida.");
  return {uid:uid,token:token};
}
async function verifyProjectOwnership(uid,projectId,token,env){
  if(!projectId||projectId.length>160||/[\\/?#]/.test(projectId))
    throw new Error("O projecto seleccionado não é válido.");
  const config=supabaseAuthConfig(env),url=new URL(config.base+"/rest/v1/projects");
  url.searchParams.set("select","id");
  url.searchParams.set("id","eq."+projectId);
  url.searchParams.set("owner_id","eq."+uid);
  url.searchParams.set("limit","1");
  let response;
  try{
    response=await fetch(url.toString(),{
      method:"GET",headers:{"apikey":config.key,"Authorization":"Bearer "+token,"Accept":"application/json"},
      signal:AbortSignal.timeout(10000)
    });
  }catch(_){throw new Error("Não foi possível confirmar a propriedade do projecto no Supabase.");}
  if(response.status===401||response.status===403)
    throw new Error("O Supabase não autorizou o acesso a este projecto. Verifique a sessão e as políticas RLS.");
  if(!response.ok)throw new Error("Não foi possível confirmar a propriedade do projecto no Supabase.");
  const rows=await response.json().catch(()=>null);
  if(!Array.isArray(rows)||rows.length!==1||String(rows[0]?.id)!==String(projectId))
    throw new Error("Este projecto não está associado à conta autenticada.");
  return true;
}

function hexToBytes(value) {
  if (!/^[0-9a-f]{64}$/i.test(value || "")) throw new Error("O serviço seguro de ligações ainda não está configurado.");
  const out = new Uint8Array(32);
  for (let i = 0; i < 32; i++) out[i] = parseInt(value.slice(i * 2, i * 2 + 2), 16);
  return out;
}

async function vaultKey(env) {
  return crypto.subtle.importKey("raw", hexToBytes(env.DATABASE_ENCRYPTION_KEY), "AES-GCM", false, ["encrypt", "decrypt"]);
}

async function encryptCredentials(env, uid, projectId, provider, value) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const aad = encoder.encode(uid + "|" + projectId + "|" + provider);
  const key = await vaultKey(env);
  const cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv: iv, additionalData: aad }, key, encoder.encode(JSON.stringify(value)));
  return { cipher: bytesToB64(new Uint8Array(cipher)), iv: bytesToB64(iv) };
}

async function decryptCredentials(env, row) {
  const aad = encoder.encode(row.user_id + "|" + row.project_id + "|" + row.provider);
  const key = await vaultKey(env);
  const clear = await crypto.subtle.decrypt({
    name: "AES-GCM", iv: b64urlToBytes(row.credentials_iv.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "")),
    additionalData: aad
  }, key, b64urlToBytes(row.credentials_ciphertext.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "")));
  return JSON.parse(decoder.decode(clear));
}

function providerLabel(provider) {
  return ({ supabase: "Supabase", firebase: "Firebase", neon: "Neon", mongodb: "MongoDB" })[provider] || "Base de dados";
}

function cleanHost(host) {
  return String(host || "").toLowerCase().replace(/[^a-z0-9.-]/g, "").slice(0, 180);
}

function validateSupabaseHost(urlValue) {
  let url;
  try { url = new URL(urlValue); } catch (_) { throw new Error("Introduza um endereço válido do Supabase."); }
  if (url.protocol !== "https:" || !url.hostname.endsWith(".supabase.co") || url.username || url.password ||
      url.port || url.search || url.hash) {
    throw new Error("Use o endereço HTTPS do projecto terminado em .supabase.co.");
  }
  return url;
}

function validateFirebaseConfig(config) {
  if (!config || typeof config !== "object") throw new Error("Preencha a configuração Web do Firebase.");
  const projectId = String(config.projectId || "").trim();
  const apiKey = String(config.apiKey || "").trim();
  if (!/^[a-z0-9][a-z0-9-]{3,29}$/.test(projectId)) throw new Error("O ID do projecto Firebase não parece válido.");
  if (!/^AIza[0-9A-Za-z_-]{20,}$/.test(apiKey)) throw new Error("A chave Web do Firebase não parece válida.");
  if (projectId === LEGACY_FIREBASE_PROVIDER_PROJECT_ID) throw new Error("Este é o Firebase interno do LUZACODE. Escolha outro projecto para evitar misturar dados.");
  return {
    apiKey: apiKey,
    projectId: projectId,
    authDomain: String(config.authDomain || "").trim().slice(0, 200),
    appId: String(config.appId || "").trim().slice(0, 200),
    messagingSenderId: String(config.messagingSenderId || "").trim().slice(0, 80),
    storageBucket: String(config.storageBucket || "").trim().slice(0, 200),
    databaseURL: String(config.databaseURL || "").trim().slice(0, 300)
  };
}

function concatBytes() {
  const arrays = Array.prototype.slice.call(arguments).map(function (item) { return item instanceof Uint8Array ? item : new Uint8Array(item); });
  const size = arrays.reduce(function (sum, item) { return sum + item.length; }, 0);
  const out = new Uint8Array(size);
  let offset = 0;
  arrays.forEach(function (item) { out.set(item, offset); offset += item.length; });
  return out;
}

function int32le(value) {
  const out = new Uint8Array(4);
  new DataView(out.buffer).setInt32(0, value, true);
  return out;
}

function uint32be(value) {
  const out = new Uint8Array(4);
  new DataView(out.buffer).setUint32(0, value, false);
  return out;
}

function readInt32le(bytes, offset) {
  return new DataView(bytes.buffer, bytes.byteOffset + offset, 4).getInt32(0, true);
}

function readUint32be(bytes, offset) {
  return new DataView(bytes.buffer, bytes.byteOffset + offset, 4).getUint32(0, false);
}

function nullTerminated(value) {
  return concatBytes(encoder.encode(String(value)), new Uint8Array([0]));
}

function makeBufferedSocket(socket) {
  const reader = socket.readable.getReader();
  const writer = socket.writable.getWriter();
  let buffer = new Uint8Array(0);
  return {
    write: async function (bytes) { await writer.write(bytes); },
    read: async function (count) {
      while (buffer.length < count) {
        const next = await reader.read();
        if (next.done) throw new Error("O servidor terminou a ligação antes de responder.");
        buffer = concatBytes(buffer, next.value);
        if (buffer.length > 1024 * 1024) throw new Error("A resposta da base de dados excedeu o limite permitido.");
      }
      const result = buffer.slice(0, count);
      buffer = buffer.slice(count);
      return result;
    },
    release: function () {
      try { reader.releaseLock(); } catch (_) {}
      try { writer.releaseLock(); } catch (_) {}
    },
    close: function () { try { socket.close(); } catch (_) {} }
  };
}

async function hmacSha256(keyBytes, dataBytes) {
  const key = await crypto.subtle.importKey("raw", keyBytes, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, dataBytes));
}

async function sha256(dataBytes) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", dataBytes));
}

async function pbkdf2Sha256(password, salt, iterations) {
  if (!Number.isInteger(iterations) || iterations < 1 || iterations > 200000) throw new Error("A base de dados pediu um número de iterações fora do limite de segurança.");
  const key = await crypto.subtle.importKey("raw", encoder.encode(String(password).normalize("NFKC")), "PBKDF2", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: salt, iterations: iterations }, key, 256));
}

function xorBytes(left, right) {
  const out = new Uint8Array(left.length);
  for (let i = 0; i < left.length; i++) out[i] = left[i] ^ right[i];
  return out;
}

function constantTimeEqual(left, right) {
  if (!left || !right || left.length !== right.length) return false;
  let diff = 0;
  for (let i = 0; i < left.length; i++) diff |= left[i] ^ right[i];
  return diff === 0;
}

function parseScramFields(value) {
  const result = {};
  String(value).split(",").forEach(function (part) {
    const at = part.indexOf("=");
    if (at > 0) result[part.slice(0, at)] = part.slice(at + 1);
  });
  return result;
}

function randomNonce() {
  return bytesToB64(crypto.getRandomValues(new Uint8Array(18))).replace(/=+$/g, "");
}

async function makeScramProof(password, username, serverFirst, nonce, channelBinding) {
  const fields = parseScramFields(serverFirst);
  if (!fields.r || fields.r.indexOf(nonce) !== 0 || !fields.s || !fields.i) throw new Error("O servidor enviou uma resposta SCRAM inválida.");
  const salt = b64urlToBytes(fields.s.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, ""));
  const iterations = Number(fields.i);
  const clientFinalWithoutProof = "c=" + (channelBinding || "biws") + ",r=" + fields.r;
  const clientFirstBare = "n=" + String(username).normalize("NFKC").replace(/=/g, "=3D").replace(/,/g, "=2C") + ",r=" + nonce;
  const clientFinal = clientFinalWithoutProof;
  const clientFirst = "n,," + clientFirstBare;
  const authMessage = clientFirstBare + "," + serverFirst + "," + clientFinal;
  const saltedPassword = await pbkdf2Sha256(password, salt, iterations);
  const clientKey = await hmacSha256(saltedPassword, encoder.encode("Client Key"));
  const storedKey = await sha256(clientKey);
  const clientSignature = await hmacSha256(storedKey, encoder.encode(authMessage));
  const proof = bytesToB64(xorBytes(clientKey, clientSignature));
  const serverKey = await hmacSha256(saltedPassword, encoder.encode("Server Key"));
  const expectedServerSignature = await hmacSha256(serverKey, encoder.encode(authMessage));
  return {
    clientFirst: clientFirst,
    clientFinal: clientFinal + ",p=" + proof,
    expectedServerSignature: expectedServerSignature
  };
}

function verifyScramServerFinal(message, expected) {
  const fields = parseScramFields(message);
  if (fields.e) throw new Error("O servidor recusou a autenticação SCRAM.");
  if (!fields.v) throw new Error("O servidor não confirmou a autenticação SCRAM.");
  const received = b64urlToBytes(fields.v.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, ""));
  if (!constantTimeEqual(received, expected)) throw new Error("A confirmação de segurança do servidor não corresponde.");
}

async function testSupabase(credentials) {
  const url = validateSupabaseHost(credentials.url);
  const key = String(credentials.publishableKey || "").trim();
  if (!key || key.length > 1000) throw new Error("Introduza a chave pública do Supabase.");
  if (key.startsWith("sb_secret_")) throw new Error("Não use uma chave secreta do Supabase. Use uma chave publishable ou anon.");
  if (key.startsWith("eyJ")) {
    try {
      const payload = decodeJwtPart(key.split(".")[1]);
      if (payload.role === "service_role") throw new Error("Não use a chave service_role. Use a chave anon ou publishable.");
    } catch (error) {
      if (String(error.message || "").includes("service_role")) throw error;
    }
  } else if (!key.startsWith("sb_publishable_")) {
    throw new Error("Use uma chave publishable sb_publishable_ ou a antiga chave anon.");
  }
  const response = await fetch(url.origin + "/rest/v1/", {
    method: "GET",
    headers: { "apikey": key, "accept": "application/openapi+json, application/json" },
    signal: AbortSignal.timeout(9000)
  });
  if (response.status === 401 || response.status === 403) throw new Error("O Supabase recusou a chave pública. Confirme a URL e a chave publishable/anon.");
  if (!response.ok) throw new Error("Não foi possível confirmar a API REST do Supabase.");
  return {
    provider: "supabase",
    displayName: "Supabase",
    endpointHost: cleanHost(url.hostname),
    databaseName: "",
    verificationLevel: "full",
    message: "API REST do Supabase respondeu e aceitou a chave pública. O acesso às tabelas continua protegido pelas políticas RLS do próprio Supabase."
  };
}

async function testFirebase(credentials) {
  const config = validateFirebaseConfig(credentials);
  const response = await fetch("https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + encodeURIComponent(config.apiKey), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ idToken: "LUZACODE-connection-check-not-a-real-token" }),
    signal: AbortSignal.timeout(9000)
  });
  const data = await response.json().catch(function () { return {}; });
  const errorText = String(data.error && data.error.message || "");
  if (/API_KEY_INVALID|API_KEY_SERVICE_BLOCKED|PROJECT_NOT_FOUND|INVALID_API_KEY/i.test(errorText)) {
    throw new Error("O Firebase não reconheceu a chave Web ou o projecto. Confirme a configuração.");
  }
  if (response.status >= 500) throw new Error("O serviço Firebase não respondeu correctamente. Tente novamente.");
  if (!/INVALID_ID_TOKEN|CONFIGURATION_NOT_FOUND|OPERATION_NOT_ALLOWED/i.test(errorText)) {
    throw new Error("O Identity Toolkit não confirmou a configuração. Verifique a chave Web, o Project ID e se o serviço de autenticação está disponível.");
  }
  return {
    provider: "firebase",
    displayName: "Firebase",
    endpointHost: "firebase.googleapis.com",
    databaseName: config.projectId,
    verificationLevel: "configuration",
    message: "O Identity Toolkit aceitou a chave Web para o teste de configuração. Isto não confirma que o Project ID e a chave pertencem ao mesmo projecto, nem testa acesso ao Firestore ou as respectivas regras."
  };
}

async function testNeon(credentials) {
  const value = String(credentials.connectionString || "").trim();
  let url;
  try { url = new URL(value); } catch (_) { throw new Error("Introduza uma connection string PostgreSQL do Neon."); }
  if (!["postgres:", "postgresql:"].includes(url.protocol) || !url.hostname.endsWith(".neon.tech") ||
      url.hostname.length > 240 || (url.port && !["5432", "6432"].includes(url.port)) ||
      !url.username || !url.password) {
    throw new Error("Use a connection string PostgreSQL do Neon, com utilizador e palavra-passe, num host terminado em .neon.tech.");
  }
  const result = await authenticatePostgres(url);
  return {
    provider: "neon",
    displayName: "Neon",
    endpointHost: cleanHost(url.hostname),
    databaseName: decodeURIComponent(url.pathname.replace(/^\//, "")) || "neondb",
    verificationLevel: "full",
    message: "Ligação TLS e autenticação PostgreSQL confirmadas. Nenhuma tabela foi lida ou alterada."
  };
}

async function authenticatePostgres(url) {
  const hostname = url.hostname;
  const port = Number(url.port || 5432);
  const username = decodeURIComponent(url.username);
  const password = decodeURIComponent(url.password);
  const database = decodeURIComponent(url.pathname.replace(/^\//, "")) || username;
  let socket;
  let stream;
  try {
    socket = connect({ hostname: hostname, port: port }, { secureTransport: "starttls" });
    stream = makeBufferedSocket(socket);
    await stream.write(concatBytes(int32be(8), uint32be(80877103)));
    const sslReply = await stream.read(1);
    if (decoder.decode(sslReply) !== "S") throw new Error("O servidor PostgreSQL não aceitou TLS. Active SSL na configuração do Neon.");
    stream.release();
    socket = socket.startTls();
    stream = makeBufferedSocket(socket);

    const startupParts = [
      uint32be(196608),
      nullTerminated("user"), nullTerminated(username),
      nullTerminated("database"), nullTerminated(database),
      nullTerminated("client_encoding"), nullTerminated("UTF8"),
      nullTerminated("application_name"), nullTerminated("LUZACODE"),
      new Uint8Array([0])
    ];
    const startupPayload = concatBytes.apply(null, startupParts);
    await stream.write(concatBytes(uint32be(startupPayload.length + 4), startupPayload));

    let scramExpected = null;
    let scramComplete = false;
    let ready = false;
    for (let step = 0; step < 24 && !ready; step++) {
      const packet = await readPostgresPacket(stream);
      if (packet.tag === "E") throw new Error("O PostgreSQL recusou a ligação. Verifique utilizador, palavra-passe e nome da base de dados.");
      if (packet.tag === "R") {
        const authType = readUint32be(packet.payload, 0);
        if (authType === 0) {
          scramComplete = true;
        } else if (authType === 10) {
          const mechanisms = decoder.decode(packet.payload.slice(4)).split("\0");
          if (mechanisms.indexOf("SCRAM-SHA-256") === -1) throw new Error("O Neon não anunciou SCRAM-SHA-256. A ligação segura não foi concluída.");
          const nonce = randomNonce();
          const clientFirstBare = "n=" + username.normalize("NFKC").replace(/=/g, "=3D").replace(/,/g, "=2C") + ",r=" + nonce;
          const clientFirst = "n,," + clientFirstBare;
          const saslPayload = concatBytes(nullTerminated("SCRAM-SHA-256"), uint32be(encoder.encode(clientFirst).length), encoder.encode(clientFirst));
          await writePostgresMessage(stream, "p", saslPayload);
          const next = await readPostgresPacket(stream);
          if (next.tag === "E" || next.tag !== "R" || readUint32be(next.payload, 0) !== 11) throw new Error("O servidor não continuou a autenticação SCRAM.");
          const serverFirst = decoder.decode(next.payload.slice(4));
          const proof = await makeScramProof(password, username, serverFirst, nonce);
          await writePostgresMessage(stream, "p", encoder.encode(proof.clientFinal));
          const final = await readPostgresPacket(stream);
          if (final.tag === "E" || final.tag !== "R" || readUint32be(final.payload, 0) !== 12) throw new Error("O servidor não confirmou a autenticação SCRAM.");
          verifyScramServerFinal(decoder.decode(final.payload.slice(4)), proof.expectedServerSignature);
          scramExpected = proof.expectedServerSignature;
          scramComplete = true;
        } else if (authType === 3) {
          await writePostgresMessage(stream, "p", nullTerminated(password));
          scramComplete = true;
        } else {
          throw new Error("Este servidor PostgreSQL pede um método de autenticação ainda não suportado. Use SCRAM-SHA-256.");
        }
      } else if (packet.tag === "Z") {
        ready = true;
      }
    }
    if (!ready || !scramComplete) throw new Error("O PostgreSQL não concluiu a autenticação.");
    return true;
  } finally {
    if (stream) stream.release();
    if (socket) { try { socket.close(); } catch (_) {} }
  }
}

function int32be(value) {
  const out = new Uint8Array(4);
  new DataView(out.buffer).setInt32(0, value, false);
  return out;
}

async function readPostgresPacket(stream) {
  const tag = decoder.decode(await stream.read(1));
  const lengthBytes = await stream.read(4);
  const length = readUint32be(lengthBytes, 0);
  if (length < 4 || length > 1024 * 1024) throw new Error("O PostgreSQL enviou um pacote inválido.");
  return { tag: tag, payload: await stream.read(length - 4) };
}

async function writePostgresMessage(stream, tag, payload) {
  await stream.write(concatBytes(encoder.encode(tag), uint32be(payload.length + 4), payload));
}

function bsonBinary(bytes) {
  return { __luzacodeBinary: bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes) };
}

function bsonElement(name, value) {
  const key = nullTerminated(name);
  if (value && value.__luzacodeBinary instanceof Uint8Array) {
    const b = value.__luzacodeBinary;
    return concatBytes(new Uint8Array([5]), key, int32le(b.length), new Uint8Array([0]), b);
  }
  if (typeof value === "string") return concatBytes(new Uint8Array([2]), key, int32le(encoder.encode(value).length + 1), nullTerminated(value));
  if (typeof value === "boolean") return concatBytes(new Uint8Array([8]), key, new Uint8Array([value ? 1 : 0]));
  if (typeof value === "number" && Number.isInteger(value) && value >= -2147483648 && value <= 2147483647) return concatBytes(new Uint8Array([16]), key, int32le(value));
  if (typeof value === "number") {
    const data = new Uint8Array(8);
    new DataView(data.buffer).setFloat64(0, value, true);
    return concatBytes(new Uint8Array([1]), key, data);
  }
  if (value && typeof value === "object") return concatBytes(new Uint8Array([3]), key, bsonEncode(value));
  throw new Error("Campo BSON não suportado.");
}

function bsonEncode(value) {
  const elements = Object.keys(value).map(function (key) { return bsonElement(key, value[key]); });
  const body = concatBytes.apply(null, elements.concat([new Uint8Array([0])]));
  return concatBytes(int32le(body.length + 4), body);
}

function readCString(bytes, offset) {
  let end = offset;
  while (end < bytes.length && bytes[end] !== 0) end++;
  return { value: decoder.decode(bytes.slice(offset, end)), next: end + 1 };
}

function parseBsonDocument(bytes, start) {
  const length = readInt32le(bytes, start);
  if (length < 5 || start + length > bytes.length) throw new Error("A resposta MongoDB contém BSON inválido.");
  const end = start + length - 1;
  let offset = start + 4;
  const result = {};
  while (offset < end) {
    const type = bytes[offset++];
    const name = readCString(bytes, offset);
    offset = name.next;
    const key = name.value;
    if (type === 1) {
      result[key] = new DataView(bytes.buffer, bytes.byteOffset + offset, 8).getFloat64(0, true); offset += 8;
    } else if (type === 2 || type === 14) {
      const size = readInt32le(bytes, offset); offset += 4;
      result[key] = decoder.decode(bytes.slice(offset, offset + size - 1)); offset += size;
    } else if (type === 3 || type === 4) {
      const nested = parseBsonDocument(bytes, offset); result[key] = nested.value; offset = nested.next;
    } else if (type === 5) {
      const size = readInt32le(bytes, offset); offset += 4;
      const subtype = bytes[offset++];
      result[key] = bytes.slice(offset, offset + size); offset += size;
      if (subtype === 2 && size >= 4) result[key] = result[key].slice(4);
    } else if (type === 7) {
      result[key] = bytesToB64(bytes.slice(offset, offset + 12)); offset += 12;
    } else if (type === 8) {
      result[key] = bytes[offset++] !== 0;
    } else if (type === 9 || type === 17 || type === 18) {
      result[key] = readInt32le(bytes, offset); offset += 8;
    } else if (type === 10) {
      result[key] = null;
    } else if (type === 16) {
      result[key] = readInt32le(bytes, offset); offset += 4;
    } else if (type === 11) {
      const pattern = readCString(bytes, offset); const flags = readCString(bytes, pattern.next);
      result[key] = { pattern: pattern.value, flags: flags.value }; offset = flags.next;
    } else {
      throw new Error("O servidor MongoDB enviou um tipo BSON não suportado.");
    }
  }
  return { value: result, next: start + length };
}

async function writeMongoCommand(stream, document) {
  const bson = bsonEncode(document);
  const body = concatBytes(int32le(0), new Uint8Array([0]), bson);
  const requestId = mongoRequestId++;
  const header = concatBytes(int32le(body.length + 16), int32le(requestId), int32le(0), int32le(2013));
  await stream.write(concatBytes(header, body));
}

async function readMongoResponse(stream) {
  const header = await stream.read(16);
  const length = readInt32le(header, 0);
  const opcode = readInt32le(header, 12);
  if (length < 21 || length > 1024 * 1024) throw new Error("O servidor MongoDB enviou um pacote inválido.");
  const body = await stream.read(length - 16);
  let document;
  if (opcode === 2013) {
    let offset = 4;
    let found = false;
    while (offset < body.length) {
      const kind = body[offset++];
      if (kind === 0) {
        document = parseBsonDocument(body, offset).value; found = true; break;
      }
      if (kind === 1) {
        const size = readInt32le(body, offset); offset += size;
      } else {
        throw new Error("O servidor MongoDB enviou uma secção desconhecida.");
      }
    }
    if (!found) throw new Error("O servidor MongoDB não devolveu um documento.");
  } else if (opcode === 1) {
    document = parseBsonDocument(body, 20).value;
  } else {
    throw new Error("O servidor MongoDB respondeu com um protocolo não suportado.");
  }
  return document;
}

async function mongoCommand(stream, command) {
  await writeMongoCommand(stream, command);
  const response = await readMongoResponse(stream);
  if (response.ok !== 1 && response.ok !== 1.0) {
    throw new Error("O MongoDB recusou o comando. Verifique as credenciais e a base de dados.");
  }
  return response;
}

async function resolveMongoSrv(hostname) {
  const endpoint = "https://cloudflare-dns.com/dns-query?name=" + encodeURIComponent("_mongodb._tcp." + hostname) + "&type=SRV";
  const response = await fetch(endpoint, { headers: { "accept": "application/dns-json" }, signal: AbortSignal.timeout(7000) });
  if (!response.ok) throw new Error("Não foi possível localizar o endereço SRV do MongoDB Atlas.");
  const data = await response.json();
  const records = (data.Answer || []).filter(function (item) { return item.type === 33; }).map(function (item) {
    const parts = String(item.data || "").trim().split(/\s+/);
    return { priority: Number(parts[0]), port: Number(parts[2]), host: String(parts[3] || "").replace(/\.$/, "").toLowerCase() };
  }).filter(function (item) { return item.host.endsWith(".mongodb.net") && item.port > 0 && item.port <= 65535; });
  if (!records.length) throw new Error("O MongoDB Atlas não devolveu um destino SRV válido.");
  records.sort(function (a, b) { return a.priority - b.priority; });
  return records[0];
}

async function testMongoDB(credentials) {
  const value = String(credentials.connectionString || "").trim();
  let url;
  try { url = new URL(value); } catch (_) { throw new Error("Introduza uma connection string MongoDB válida."); }
  if (!["mongodb:", "mongodb+srv:"].includes(url.protocol) || !url.hostname.endsWith(".mongodb.net") ||
      !url.username || !url.password || url.hostname.length > 240) {
    throw new Error("Use uma connection string MongoDB Atlas com utilizador e palavra-passe.");
  }
  const username = decodeURIComponent(url.username);
  const password = decodeURIComponent(url.password);
  let hostname = url.hostname.toLowerCase();
  let port = Number(url.port || 27017);
  if (url.protocol === "mongodb+srv:") {
    const srv = await resolveMongoSrv(hostname);
    hostname = srv.host;
    port = srv.port;
  }
  if (port !== 27017) throw new Error("O MongoDB Atlas deve usar a porta padrão 27017.");
  const database = decodeURIComponent(url.pathname.replace(/^\//, "")) || "admin";
  const authSource = url.searchParams.get("authSource") || database || "admin";
  await authenticateMongo(hostname, port, username, password, authSource, database);
  return {
    provider: "mongodb",
    displayName: "MongoDB",
    endpointHost: cleanHost(url.hostname),
    databaseName: database,
    verificationLevel: "full",
    message: "Ligação TLS, autenticação SCRAM e comando ping confirmados. Nenhuma colecção foi lida ou alterada."
  };
}

async function authenticateMongo(hostname, port, username, password, authSource, database) {
  let socket;
  let stream;
  try {
    socket = connect({ hostname: hostname, port: port }, { secureTransport: "on" });
    stream = makeBufferedSocket(socket);
    const hello = await mongoCommand(stream, { hello: 1, helloOk: true, isMaster: 1, maxAwaitTimeMS: 5000 });
    if (hello.maxWireVersion && hello.maxWireVersion < 7) throw new Error("Esta versão do MongoDB não suporta o método SCRAM-SHA-256 necessário.");
    const nonce = randomNonce();
    const clientFirstBare = "n=" + username.normalize("NFKC").replace(/=/g, "=3D").replace(/,/g, "=2C") + ",r=" + nonce;
    const clientFirst = "n,," + clientFirstBare;
    const start = await mongoCommand(stream, {
      saslStart: 1,
      mechanism: "SCRAM-SHA-256",
      payload: bsonBinary(encoder.encode(clientFirst)),
      autoAuthorize: 1,
      "$db": authSource
    });
    if (!(start.payload instanceof Uint8Array)) throw new Error("O MongoDB não iniciou a autenticação SCRAM.");
    const serverFirst = decoder.decode(start.payload);
    const proof = await makeScramProof(password, username, serverFirst, nonce);
    const continued = await mongoCommand(stream, {
      saslContinue: 1,
      conversationId: Number(start.conversationId),
      payload: bsonBinary(encoder.encode(proof.clientFinal)),
      "$db": authSource
    });
    if (!(continued.payload instanceof Uint8Array)) throw new Error("O MongoDB não confirmou a autenticação.");
    verifyScramServerFinal(decoder.decode(continued.payload), proof.expectedServerSignature);
    await mongoCommand(stream, { ping: 1, "$db": database });
  } finally {
    if (stream) stream.release();
    if (socket) { try { socket.close(); } catch (_) {} }
  }
}

async function testProvider(provider, credentials) {
  if (provider === "supabase") return testSupabase(credentials || {});
  if (provider === "firebase") return testFirebase(credentials || {});
  if (provider === "neon") return testNeon(credentials || {});
  if (provider === "mongodb") return testMongoDB(credentials || {});
  throw new Error("Fornecedor de base de dados não suportado.");
}

async function listConnections(env, uid, projectId) {
  const query = await env.CONNECTIONS.prepare(
    "SELECT provider, display_name, endpoint_host, database_name, status, verification_level, created_at, updated_at, last_tested_at FROM project_database_connections WHERE user_id = ? AND project_id = ? ORDER BY updated_at DESC"
  ).bind(uid, projectId).all();
  return (query.results || []).map(function (row) {
    return {
      provider: row.provider,
      displayName: row.display_name,
      endpointHost: row.endpoint_host,
      databaseName: row.database_name,
      status: row.status,
      verificationLevel: row.verification_level,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      lastTestedAt: row.last_tested_at
    };
  });
}

async function connectProvider(env, uid, projectId, provider, credentials) {
  const tested = await testProvider(provider, credentials);
  const encrypted = await encryptCredentials(env, uid, projectId, provider, credentials);
  const now = Date.now();
  const id = crypto.randomUUID();
  await env.CONNECTIONS.prepare(
    "INSERT INTO project_database_connections (id,user_id,project_id,provider,display_name,endpoint_host,database_name,credentials_ciphertext,credentials_iv,encryption_version,status,created_at,updated_at,last_tested_at,verification_level) VALUES (?,?,?,?,?,?,?,?,?,1,'connected',?,?,?,?) ON CONFLICT(user_id,project_id,provider) DO UPDATE SET display_name=excluded.display_name,endpoint_host=excluded.endpoint_host,database_name=excluded.database_name,credentials_ciphertext=excluded.credentials_ciphertext,credentials_iv=excluded.credentials_iv,status='connected',updated_at=excluded.updated_at,last_tested_at=excluded.last_tested_at,verification_level=excluded.verification_level"
  ).bind(
    id, uid, projectId, provider, tested.displayName, tested.endpointHost || "", tested.databaseName || "",
    encrypted.cipher, encrypted.iv, now, now, now, tested.verificationLevel
  ).run();
  return { provider: provider, displayName: tested.displayName, status: "connected", verificationLevel: tested.verificationLevel, message: tested.message };
}

async function retestProvider(env, uid, projectId, provider) {
  const row = await env.CONNECTIONS.prepare(
    "SELECT * FROM project_database_connections WHERE user_id = ? AND project_id = ? AND provider = ? LIMIT 1"
  ).bind(uid, projectId, provider).first();
  if (!row) throw new Error("Ainda não existe uma ligação guardada para este fornecedor.");
  try {
    const credentials = await decryptCredentials(env, row);
    const tested = await testProvider(provider, credentials);
    const now = Date.now();
    await env.CONNECTIONS.prepare(
      "UPDATE project_database_connections SET status='connected',last_tested_at=?,updated_at=?,verification_level=? WHERE user_id=? AND project_id=? AND provider=?"
    ).bind(now, now, tested.verificationLevel, uid, projectId, provider).run();
    return { provider: provider, status: "connected", verificationLevel: tested.verificationLevel, message: tested.message };
  } catch (_) {
    await env.CONNECTIONS.prepare(
      "UPDATE project_database_connections SET status='needs_attention',last_tested_at=?,updated_at=? WHERE user_id=? AND project_id=? AND provider=?"
    ).bind(Date.now(), Date.now(), uid, projectId, provider).run();
    throw new Error("O teste da ligação falhou. Confirme as credenciais e as permissões de rede do fornecedor.");
  }
}


// =========================================================
// FASE 5 — Integrações e publicação de projectos
// Tokens dos serviços cifrados no D1; nunca são devolvidos ao cliente.
// =========================================================
const deployProviderNames={cloudflare:"Cloudflare Pages",netlify:"Netlify",vercel:"Vercel",render:"Render"};
const deployProviderHosts={cloudflare:"api.cloudflare.com",netlify:"api.netlify.com",vercel:"api.vercel.com",render:"api.render.com"};

function deploySlug(value){
  return String(value||"").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")
    .replace(/[^a-z0-9._-]+/g,"-").replace(/^[._-]+|[._-]+$/g,"").replace(/-{2,}/g,"-").slice(0,80);
}

function deployValidateTarget(provider,credentials){
  const c=credentials||{};
  if(provider==="cloudflare"){
    const accountId=String(c.accountId||"").trim();
    const projectName=deploySlug(c.projectName);
    const token=String(c.apiToken||"").trim();
    if(!/^[a-f0-9]{32}$/i.test(accountId))throw new Error("O Account ID do Cloudflare deve ter 32 caracteres hexadecimais.");
    if(!projectName||!/^[a-z0-9][a-z0-9-]*$/.test(projectName))throw new Error("Introduza um nome válido para o projecto Cloudflare Pages.");
    if(token.length<20||token.length>4000)throw new Error("Introduza um token de API Cloudflare válido.");
    return {apiToken:token,accountId:accountId,projectName:projectName};
  }
  if(provider==="netlify"){
    const token=String(c.apiToken||"").trim();
    const siteName=deploySlug(c.siteName);
    if(token.length<20||token.length>4000)throw new Error("Introduza um token de acesso Netlify válido.");
    if(!siteName||!/^[a-z0-9][a-z0-9-]*$/.test(siteName))throw new Error("Introduza um nome válido para o site Netlify.");
    return {apiToken:token,siteName:siteName};
  }
  if(provider==="vercel"){
    const token=String(c.apiToken||"").trim();
    const projectName=deploySlug(c.projectName);
    const teamId=String(c.teamId||"").trim();
    if(token.length<20||token.length>4000)throw new Error("Introduza um token de acesso Vercel válido.");
    if(!projectName||!/^[a-z0-9][a-z0-9._-]{0,99}$/.test(projectName)||projectName.includes("---"))throw new Error("Introduza um nome válido para o projecto Vercel.");
    if(teamId&&!/^team_[a-zA-Z0-9]+$/.test(teamId))throw new Error("O Team ID Vercel não parece válido.");
    return {apiToken:token,projectName:projectName,teamId:teamId};
  }
  if(provider==="render"){
    const token=String(c.apiToken||"").trim();
    const serviceId=String(c.serviceId||"").trim();
    if(token.length<20||token.length>4000)throw new Error("Introduza uma API key Render válida.");
    if(!/^[a-zA-Z0-9_-]{5,120}$/.test(serviceId))throw new Error("Introduza o ID de um serviço Render já existente.");
    return {apiToken:token,serviceId:serviceId};
  }
  throw new Error("Fornecedor de Deploy desconhecido.");
}

async function deployFetch(url,token,options){
  const opts=options||{};
  const headers=new Headers(opts.headers||{});
  headers.set("Authorization","Bearer "+token);
  headers.set("Accept","application/json");
  if(opts.json!==undefined){headers.set("Content-Type","application/json");opts.body=JSON.stringify(opts.json);}
  const response=await fetch(url,{method:opts.method||"GET",headers:headers,body:opts.body,signal:AbortSignal.timeout(opts.timeout||25000)});
  const contentType=response.headers.get("content-type")||"";
  const data=contentType.includes("json")?await response.json().catch(()=>null):null;
  if(!response.ok){
    const message=String(data?.errors?.[0]?.message||data?.error?.message||data?.message||"");
    throw new Error(message||("O fornecedor recusou o pedido ("+response.status+")."));
  }
  return {response:response,data:data};
}

async function testDeployProvider(provider,credentials){
  const c=deployValidateTarget(provider,credentials);
  if(provider==="cloudflare"){
    const result=await deployFetch("https://api.cloudflare.com/client/v4/accounts/"+c.accountId+"/pages/projects?per_page=10",c.apiToken);
    if(result.data?.success===false)throw new Error("O Cloudflare não autorizou a consulta dos projectos Pages. Confirme o token e a permissão Pages Read/Edit.");
    return {provider:provider,displayName:"Cloudflare Pages",endpointHost:deployProviderHosts[provider],targetId:c.accountId,targetName:c.projectName,verificationLevel:"token_and_account",message:"Token aceite e acesso à conta Cloudflare confirmado. O projecto Pages será criado no primeiro deployment se ainda não existir."};
  }
  if(provider==="netlify"){
    await deployFetch("https://api.netlify.com/api/v1/user",c.apiToken);
    return {provider:provider,displayName:"Netlify",endpointHost:deployProviderHosts[provider],targetId:"",targetName:c.siteName,verificationLevel:"token",message:"Token Netlify aceite. O site será encontrado ou criado com o nome escolhido no primeiro deployment."};
  }
  if(provider==="vercel"){
    await deployFetch("https://api.vercel.com/v2/user",c.apiToken);
    const query=c.teamId?"?teamId="+encodeURIComponent(c.teamId):"";
    const projectCheck=await fetch("https://api.vercel.com/v9/projects/"+encodeURIComponent(c.projectName)+query,{headers:{Authorization:"Bearer "+c.apiToken,Accept:"application/json"},signal:AbortSignal.timeout(12000)});
    if(projectCheck.status===401||projectCheck.status===403)throw new Error("O token Vercel não tem permissão para consultar os projectos da equipa seleccionada.");
    if(projectCheck.status!==404&&!projectCheck.ok)throw new Error("Não foi possível validar o projecto Vercel.");
    return {provider:provider,displayName:"Vercel",endpointHost:deployProviderHosts[provider],targetId:"",targetName:c.projectName,verificationLevel:"token",message:projectCheck.status===404?"Token aceite. O projecto Vercel será criado no primeiro deployment.":"Token aceite e projecto Vercel localizado."};
  }
  if(provider==="render"){
    const result=await deployFetch("https://api.render.com/v1/services/"+encodeURIComponent(c.serviceId),c.apiToken);
    const service=result.data?.service||result.data||{};
    if(String(service.id||"")!==c.serviceId)throw new Error("O ID do serviço Render não corresponde ao serviço devolvido.");
    const repo=String(service.repo||"");
    const branch=String(service.branch||"");
    return {provider:provider,displayName:"Render",endpointHost:deployProviderHosts[provider],targetId:c.serviceId,targetName:String(service.name||c.serviceId),verificationLevel:"service",message:repo?"Serviço Render confirmado. O seu próximo deployment irá usar o repositório Git ligado ao serviço ("+repo+(branch?", branch "+branch:"")+"), não os ficheiros internos ainda não enviados do LUZACODE.":"Serviço Render confirmado. O deployment irá usar a origem já configurada nesse serviço."};
  }
  throw new Error("Fornecedor de Deploy desconhecido.");
}

async function listDeployConnections(env,uid,projectId){
  const result=await env.CONNECTIONS.prepare(
    "SELECT provider,display_name,endpoint_host,target_id,target_name,status,created_at,updated_at,last_tested_at FROM project_deploy_connections WHERE user_id=? AND project_id=? ORDER BY updated_at DESC"
  ).bind(uid,projectId).all();
  return (result.results||[]).map(row=>({
    provider:row.provider,displayName:row.display_name,endpointHost:row.endpoint_host,
    targetId:row.target_id,targetName:row.target_name,status:row.status,
    createdAt:row.created_at,updatedAt:row.updated_at,lastTestedAt:row.last_tested_at
  }));
}

async function listProjectDeploymentHistory(env,uid,projectId){
  const result=await env.CONNECTIONS.prepare(
    "SELECT id,provider,target_name,deployment_id,deployment_url,environment,status,message,branch_name,created_at FROM project_deployment_history WHERE user_id=? AND project_id=? ORDER BY created_at DESC LIMIT 20"
  ).bind(uid,projectId).all();
  return (result.results||[]).map(row=>({
    id:row.id,provider:row.provider,targetName:row.target_name,deploymentId:row.deployment_id,
    url:row.deployment_url,environment:row.environment,status:row.status,message:row.message,
    branchName:row.branch_name,createdAt:row.created_at
  }));
}

async function decryptDeployCredentials(env,row){
  const aad=encoder.encode(row.user_id+"|"+row.project_id+"|deploy_"+row.provider);
  const key=await vaultKey(env);
  const iv=base64ToBytes(row.credentials_iv);
  const cipher=base64ToBytes(row.credentials_ciphertext);
  const clear=await crypto.subtle.decrypt({name:"AES-GCM",iv:iv,additionalData:aad},key,cipher);
  return JSON.parse(decoder.decode(clear));
}

function base64ToBytes(value){
  const raw=atob(String(value||""));
  const out=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)out[i]=raw.charCodeAt(i);
  return out;
}

function deployBytesToBase64(value){
  let raw="";
  for(let i=0;i<value.length;i+=0x8000)raw+=String.fromCharCode.apply(null,value.subarray(i,i+0x8000));
  return btoa(raw);
}

function normalizeDeployPath(value){
  const path=String(value||"").replace(/\\/g,"/").replace(/^\/+/,"");
  if(!path||path.length>240||path.includes("?")||path.includes("#")||/[\u0000-\u001f\u007f]/.test(path))throw new Error("Um caminho de ficheiro não é válido para publicação.");
  const parts=path.split("/");
  if(parts.some(part=>!part||part==="."||part===".."||/[<>:"|?*]/.test(part)))throw new Error("O caminho "+path+" contém um segmento inválido.");
  if(parts.some(part=>/^\.env(?:\.|$)/i.test(part))||parts.some(part=>part===".git"||part===".vercel"))throw new Error("Retire ficheiros .env, .git ou .vercel antes de publicar. Estes ficheiros podem conter segredos ou dados locais.");
  if(/\.(?:pem|key|p12|pfx)$/i.test(path)||/(?:^|\/)(?:id_rsa|id_ed25519)$/i.test(path))throw new Error("A publicação foi bloqueada porque o projecto contém um possível ficheiro de chave privada: "+path+".");
  return path;
}

function validateDeployFiles(rawFiles){
  if(!Array.isArray(rawFiles)||!rawFiles.length)throw new Error("Este projecto não tem ficheiros para publicar.");
  if(rawFiles.length>2000)throw new Error("O projecto ultrapassa o limite de 2.000 ficheiros por publicação nesta versão.");
  const seen=new Set();
  const files=[];
  let totalBytes=0;
  for(const source of rawFiles){
    const path=normalizeDeployPath(source?.path);
    const key=path.toLowerCase();
    if(seen.has(key))throw new Error("Existem caminhos duplicados no projecto: "+path+".");
    seen.add(key);
    const binary=!!source.binary;
    const bytes=binary?base64ToBytes(source.content):encoder.encode(String(source.content??""));
    if(bytes.length>8*1024*1024)throw new Error("O ficheiro "+path+" ultrapassa o limite de 8 MB.");
    totalBytes+=bytes.length;
    if(totalBytes>8*1024*1024)throw new Error("O projecto ultrapassa o limite de 8 MB de ficheiros por publicação nesta versão.");
    files.push({path:path,bytes:bytes,mimeType:String(source.mimeType||"application/octet-stream").slice(0,120)});
  }
  return files;
}

function md5Deploy(bytes){
  const shifts=[7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21];
  const total=Math.ceil((bytes.length+9)/64)*64;
  const msg=new Uint8Array(total);msg.set(bytes);msg[bytes.length]=128;
  const bits=BigInt(bytes.length)*8n;
  for(let i=0;i<8;i++)msg[total-8+i]=Number((bits>>BigInt(8*i))&255n);
  let a0=0x67452301|0,b0=0xefcdab89|0,c0=0x98badcfe|0,d0=0x10325476|0;
  const k=Array.from({length:64},(_,i)=>Math.floor(Math.abs(Math.sin(i+1))*4294967296)>>>0);
  for(let off=0;off<total;off+=64){
    const m=new Int32Array(16);
    for(let i=0;i<16;i++){const p=off+i*4;m[i]=(msg[p]|(msg[p+1]<<8)|(msg[p+2]<<16)|(msg[p+3]<<24))|0;}
    let a=a0,b=b0,c=c0,d=d0;
    for(let i=0;i<64;i++){
      let f,g;
      if(i<16){f=(b&c)|(~b&d);g=i;}
      else if(i<32){f=(d&b)|(~d&c);g=(5*i+1)%16;}
      else if(i<48){f=b^c^d;g=(3*i+5)%16;}
      else{f=c^(b|~d);g=(7*i)%16;}
      const sum=(a+f+(k[i]|0)+m[g])|0,s=shifts[i];
      const rotated=(sum<<s)|(sum>>>(32-s)),next=(b+rotated)|0;
      a=d;d=c;c=b;b=next;
    }
    a0=(a0+a)|0;b0=(b0+b)|0;c0=(c0+c)|0;d0=(d0+d)|0;
  }
  const out=new Uint8Array(16),states=[a0,b0,c0,d0];
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)out[i*4+j]=(states[i]>>>(j*8))&255;
  return Array.from(out).map(x=>x.toString(16).padStart(2,"0")).join("");
}

async function sha1Deploy(bytes){
  const digest=await crypto.subtle.digest("SHA-1",bytes);
  return Array.from(new Uint8Array(digest)).map(x=>x.toString(16).padStart(2,"0")).join("");
}

function deployCrc32(bytes){
  let crc=0xffffffff;
  for(let i=0;i<bytes.length;i++){crc^=bytes[i];for(let j=0;j<8;j++)crc=(crc&1)?(crc>>>1)^0xedb88320:crc>>>1;}
  return (crc^0xffffffff)>>>0;
}

function zipUint16(value){const out=new Uint8Array(2);new DataView(out.buffer).setUint16(0,value,true);return out;}
function zipUint32(value){const out=new Uint8Array(4);new DataView(out.buffer).setUint32(0,value>>>0,true);return out;}
function zipJoin(parts){
  const total=parts.reduce((sum,part)=>sum+part.length,0),out=new Uint8Array(total);let offset=0;
  for(const part of parts){out.set(part,offset);offset+=part.length;}return out;
}

function buildDeployZip(files){
  const local=[],central=[];
  let offset=0;
  const dosTime=0,dosDate=0x5c21;
  for(const file of files){
    const name=encoder.encode(file.path);
    const crc=deployCrc32(file.bytes),size=file.bytes.length;
    const header=zipJoin([
      zipUint32(0x04034b50),zipUint16(20),zipUint16(0x0800),zipUint16(0),
      zipUint16(dosTime),zipUint16(dosDate),zipUint32(crc),zipUint32(size),zipUint32(size),
      zipUint16(name.length),zipUint16(0),name
    ]);
    local.push(header,file.bytes);
    const cdir=zipJoin([
      zipUint32(0x02014b50),zipUint16(20),zipUint16(20),zipUint16(0x0800),zipUint16(0),
      zipUint16(dosTime),zipUint16(dosDate),zipUint32(crc),zipUint32(size),zipUint32(size),
      zipUint16(name.length),zipUint16(0),zipUint16(0),zipUint16(0),zipUint16(0),
      zipUint32(0),zipUint32(offset),name
    ]);
    central.push(cdir);
    offset+=header.length+size;
  }
  const centralBytes=zipJoin(central);
  const end=zipJoin([
    zipUint32(0x06054b50),zipUint16(0),zipUint16(0),zipUint16(files.length),zipUint16(files.length),
    zipUint32(centralBytes.length),zipUint32(offset),zipUint16(0)
  ]);
  return zipJoin([...local,centralBytes,end]);
}

async function saveDeployConnection(env,uid,projectId,provider,credentials){
  const tested=await testDeployProvider(provider,credentials);
  const cipher=await encryptCredentials(env,uid,projectId,"deploy_"+provider,credentials);
  const now=Date.now();
  await env.CONNECTIONS.prepare(
    "INSERT INTO project_deploy_connections (id,user_id,project_id,provider,display_name,endpoint_host,target_id,target_name,credentials_ciphertext,credentials_iv,encryption_version,status,created_at,updated_at,last_tested_at) VALUES (?,?,?,?,?,?,?,?,?,?,1,'connected',?,?,?) ON CONFLICT(user_id,project_id,provider) DO UPDATE SET display_name=excluded.display_name,endpoint_host=excluded.endpoint_host,target_id=excluded.target_id,target_name=excluded.target_name,credentials_ciphertext=excluded.credentials_ciphertext,credentials_iv=excluded.credentials_iv,status='connected',updated_at=excluded.updated_at,last_tested_at=excluded.last_tested_at"
  ).bind(crypto.randomUUID(),uid,projectId,provider,tested.displayName,tested.endpointHost,tested.targetId||"",tested.targetName||"",cipher.cipher,cipher.iv,now,now,now).run();
  return {provider:provider,displayName:tested.displayName,targetName:tested.targetName,status:"connected",verificationLevel:tested.verificationLevel,message:tested.message};
}

async function getDeployConnection(env,uid,projectId,provider){
  const row=await env.CONNECTIONS.prepare(
    "SELECT * FROM project_deploy_connections WHERE user_id=? AND project_id=? AND provider=? LIMIT 1"
  ).bind(uid,projectId,provider).first();
  if(!row)throw new Error("Conecte primeiro "+(deployProviderNames[provider]||"o serviço")+" a este projecto.");
  const credentials=await decryptDeployCredentials(env,row);
  return {row:row,credentials:credentials};
}

async function retestDeployConnection(env,uid,projectId,provider){
  const connection=await getDeployConnection(env,uid,projectId,provider);
  try{
    const tested=await testDeployProvider(provider,connection.credentials);
    const now=Date.now();
    await env.CONNECTIONS.prepare("UPDATE project_deploy_connections SET status='connected',last_tested_at=?,updated_at=? WHERE user_id=? AND project_id=? AND provider=?")
      .bind(now,now,uid,projectId,provider).run();
    return {provider:provider,status:"connected",message:tested.message};
  }catch(_){
    await env.CONNECTIONS.prepare("UPDATE project_deploy_connections SET status='needs_attention',last_tested_at=?,updated_at=? WHERE user_id=? AND project_id=? AND provider=?")
      .bind(Date.now(),Date.now(),uid,projectId,provider).run();
    throw new Error("O teste do serviço falhou. Confirme o token, a conta e o alvo de publicação.");
  }
}

async function deployToCloudflare(env,credentials,files,environment,projectName){
  const account=credentials.accountId,token=credentials.apiToken;
  const base="https://api.cloudflare.com/client/v4/accounts/"+account;
  const projectUrl=base+"/pages/projects/"+encodeURIComponent(credentials.projectName);
  let projectResponse=await fetch(projectUrl,{headers:{Authorization:"Bearer "+token,Accept:"application/json"},signal:AbortSignal.timeout(15000)});
  if(projectResponse.status===404){
    const created=await deployFetch(base+"/pages/projects",token,{method:"POST",json:{name:credentials.projectName,production_branch:"main",build_config:{build_command:"",destination_dir:"."}}});
    if(created.data?.success===false)throw new Error("Não foi possível criar o projecto Cloudflare Pages.");
    projectResponse=await fetch(projectUrl,{headers:{Authorization:"Bearer "+token,Accept:"application/json"},signal:AbortSignal.timeout(15000)});
  }
  if(!projectResponse.ok)throw new Error("Não foi possível abrir o projecto Cloudflare Pages seleccionado.");
  const tokenResult=await deployFetch(projectUrl+"/upload-token",token);
  const uploadJwt=tokenResult.data?.result?.jwt;
  if(!uploadJwt)throw new Error("O Cloudflare não devolveu um token temporário de upload.");
  const manifest={};
  const hashes=[];
  const uploadItems=[];
  for(const file of files){
    const hash=md5Deploy(file.bytes);
    manifest["/"+file.path]=hash;
    hashes.push(hash);
    uploadItems.push({hash:hash,bytes:file.bytes,mimeType:file.mimeType});
  }
  const check=await fetch("https://api.cloudflare.com/client/v4/pages/assets/check-missing",{
    method:"POST",headers:{Authorization:"Bearer "+uploadJwt,"Content-Type":"application/json",Accept:"application/json"},
    body:JSON.stringify({hashes:hashes}),signal:AbortSignal.timeout(20000)
  });
  const checkData=await check.json().catch(()=>null);
  if(!check.ok||checkData?.success===false)throw new Error("O Cloudflare não conseguiu verificar os ficheiros a enviar.");
  const missing=new Set(Array.isArray(checkData?.result)?checkData.result:[]);
  if(uploadItems.length>100)throw new Error("Cloudflare Pages está limitado a 100 ficheiros por publicação nesta versão.");
  const missingItems=uploadItems.filter(item=>missing.has(item.hash));
  for(let offset=0;offset<missingItems.length;offset+=20){
    const batch=missingItems.slice(offset,offset+20).map(item=>({
      key:item.hash,value:deployBytesToBase64(item.bytes),base64:true,
      metadata:{contentType:item.mimeType}
    }));
    const upload=await fetch("https://api.cloudflare.com/client/v4/pages/assets/upload",{
      method:"POST",headers:{Authorization:"Bearer "+uploadJwt,"Content-Type":"application/json",Accept:"application/json"},
      body:JSON.stringify(batch),signal:AbortSignal.timeout(25000)
    });
    const uploadData=await upload.json().catch(()=>null);
    if(!upload.ok||uploadData?.success===false)throw new Error("O Cloudflare não conseguiu enviar um lote de ficheiros do projecto.");
  }
  const registered=await fetch("https://api.cloudflare.com/client/v4/pages/assets/upsert-hashes",{
    method:"POST",headers:{Authorization:"Bearer "+uploadJwt,"Content-Type":"application/json",Accept:"application/json"},
    body:JSON.stringify({hashes:hashes}),signal:AbortSignal.timeout(20000)
  });
  const registeredData=await registered.json().catch(()=>null);
  if(!registered.ok||registeredData?.success===false)throw new Error("O Cloudflare não conseguiu registar os ficheiros publicados.");
  const form=new FormData();
  form.append("branch",environment==="production"?"main":"luzacode-preview");
  form.append("commit_message","Publicação a partir do LUZACODE — "+projectName);
  form.append("commit_dirty","false");
  form.append("pages_build_output_dir",".");
  form.append("manifest",JSON.stringify(manifest));
  const deployed=await deployFetch(base+"/pages/projects/"+encodeURIComponent(credentials.projectName)+"/deployments",token,{method:"POST",body:form,timeout:45000});
  const result=deployed.data?.result||{};
  return {deploymentId:String(result.id||""),url:String(result.url||""),status:String(result.latest_stage?.status||"queued"),message:environment==="production"?"Deployment Cloudflare Pages enviado para produção.":"Deployment Cloudflare Pages enviado para preview."};
}

async function ensureNetlifySite(credentials){
  const list=await deployFetch("https://api.netlify.com/api/v1/sites?per_page=100",credentials.apiToken);
  const sites=Array.isArray(list.data)?list.data:[];
  let site=sites.find(item=>String(item.name||"").toLowerCase()===credentials.siteName.toLowerCase());
  if(!site){
    const created=await deployFetch("https://api.netlify.com/api/v1/sites",credentials.apiToken,{method:"POST",json:{name:credentials.siteName}});
    site=created.data;
  }
  if(!site?.id)throw new Error("Não foi possível localizar ou criar o site Netlify.");
  return site;
}

async function deployToNetlify(credentials,files,environment){
  if(files.length>40)throw new Error("O Netlify está limitado a 40 ficheiros por publicação nesta versão. Divida o projecto em partes menores.");
  const site=await ensureNetlifySite(credentials);
  const digests={};
  const byDigest=new Map();
  for(const file of files){
    const digest=await sha1Deploy(file.bytes);
    digests["/"+file.path]=digest;
    byDigest.set(digest,file);
  }
  const created=await deployFetch("https://api.netlify.com/api/v1/sites/"+encodeURIComponent(site.id)+"/deploys",credentials.apiToken,{
    method:"POST",json:{files:digests,draft:environment!=="production"},timeout:30000
  });
  const deploy=created.data||{};
  if(!deploy.id)throw new Error("O Netlify não devolveu um ID de deployment.");
  const required=Array.isArray(deploy.required)?deploy.required:[];
  for(const digest of required){
    const file=byDigest.get(digest);
    if(!file)throw new Error("O Netlify pediu um ficheiro que não está no manifesto enviado.");
    const encodedPath=file.path.split("/").map(encodeURIComponent).join("/");
    const put=await fetch("https://api.netlify.com/api/v1/deploys/"+encodeURIComponent(deploy.id)+"/files/"+encodedPath,{
      method:"PUT",headers:{Authorization:"Bearer "+credentials.apiToken,Accept:"application/json","Content-Type":"application/octet-stream"},
      body:file.bytes,signal:AbortSignal.timeout(25000)
    });
    if(!put.ok)throw new Error("O Netlify não conseguiu receber o ficheiro "+file.path+".");
  }
  const state=await deployFetch("https://api.netlify.com/api/v1/deploys/"+encodeURIComponent(deploy.id),credentials.apiToken);
  const final=state.data||deploy;
  return {deploymentId:String(deploy.id),url:String(final.ssl_url||final.deploy_ssl_url||final.url||site.ssl_url||site.url||""),status:String(final.state||"processing"),message:environment==="production"?"Deployment Netlify criado para produção.":"Deployment Netlify criado como draft/preview; o site publicado actual não foi substituído."};
}

async function ensureVercelProject(credentials){
  const query=credentials.teamId?"?teamId="+encodeURIComponent(credentials.teamId):"";
  const projectUrl="https://api.vercel.com/v9/projects/"+encodeURIComponent(credentials.projectName)+query;
  let response=await fetch(projectUrl,{headers:{Authorization:"Bearer "+credentials.apiToken,Accept:"application/json"},signal:AbortSignal.timeout(15000)});
  if(response.status===404){
    const created=await deployFetch("https://api.vercel.com/v11/projects"+query,credentials.apiToken,{
      method:"POST",json:{name:credentials.projectName,framework:null}
    });
    return created.data||{};
  }
  if(!response.ok)throw new Error("Não foi possível consultar o projecto Vercel. Verifique o Team ID e as permissões.");
  return await response.json();
}

async function deployToVercel(credentials,files,environment){
  if(files.length>500)throw new Error("A Vercel está limitada a 500 ficheiros por publicação nesta versão.");
  await ensureVercelProject(credentials);
  const query=credentials.teamId?"?teamId="+encodeURIComponent(credentials.teamId):"";
  const inlineFiles=files.map(file=>({
    file:file.path,
    data:deployBytesToBase64(file.bytes),
    encoding:"base64"
  }));
  const created=await deployFetch("https://api.vercel.com/v13/deployments"+query,credentials.apiToken,{
    method:"POST",json:{
      name:credentials.projectName,
      project:credentials.projectName,
      target:environment==="production"?"production":undefined,
      files:inlineFiles,
      projectSettings:{framework:null,buildCommand:null,devCommand:null,installCommand:null,outputDirectory:"."}
    },timeout:45000
  });
  const result=created.data||{};
  if(!result.id)throw new Error("A Vercel não devolveu um ID de deployment.");
  const deploymentUrl=result.url?(String(result.url).startsWith("http")?String(result.url):"https://"+String(result.url)):"";
  return {deploymentId:String(result.id),url:deploymentUrl,status:String(result.readyState||"QUEUED"),message:environment==="production"?"Deployment Vercel criado para produção.":"Deployment Vercel criado como preview."};
}

async function deployToRender(credentials){
  const serviceResult=await deployFetch("https://api.render.com/v1/services/"+encodeURIComponent(credentials.serviceId),credentials.apiToken);
  const service=serviceResult.data?.service||serviceResult.data||{};
  if(String(service.id||"")!==credentials.serviceId)throw new Error("O serviço Render ligado não foi encontrado.");
  if(service.type==="cron_job")throw new Error("Este serviço Render é uma tarefa agendada e não aceita este tipo de publicação.");
  const created=await deployFetch("https://api.render.com/v1/services/"+encodeURIComponent(credentials.serviceId)+"/deploys",credentials.apiToken,{
    method:"POST",json:{clearCache:"do_not_clear"},timeout:30000
  });
  const deployment=created.data?.deploy||created.data||{};
  return {
    deploymentId:String(deployment.id||""),
    url:String(service.serviceDetails?.url||service.url||""),
    status:String(deployment.status||deployment.state||"queued"),
    message:"O Render foi instruído a publicar o serviço ligado. A origem é o repositório/branch configurado no Render; os ficheiros internos do editor LUZACODE ainda não são enviados para Render nesta fase."
  };
}

async function recordProjectDeployment(env,uid,projectId,provider,target,environment,branch,result){
  const now=Date.now(),id=crypto.randomUUID();
  await env.CONNECTIONS.prepare(
    "INSERT INTO project_deployment_history (id,user_id,project_id,provider,target_name,deployment_id,deployment_url,environment,status,message,branch_name,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)"
  ).bind(id,uid,projectId,provider,target||"",result.deploymentId||"",result.url||"",environment,result.status||"queued",result.message||"",branch||"",now).run();
  return {...result,id:id,provider:provider,targetName:target||"",environment:environment,branchName:branch||"",createdAt:now};
}

async function handleDeployRequest(context,cors){
  const request=context.request,env=context.env;
  if(request.method==="OPTIONS")return new Response(null,{status:204,headers:cors});
  if(request.headers.get("Origin")&&!cors["Access-Control-Allow-Origin"])return json({error:"Origem não autorizada."},403,cors);
  if(!env.CONNECTIONS||!env.DATABASE_ENCRYPTION_KEY||!env.SUPABASE_URL||!env.SUPABASE_PUBLISHABLE_KEY)return json({error:"O serviço seguro de Deploy ainda não está configurado."},503,cors);
  try{
    const auth=await verifySupabaseToken(request,env);
    const url=new URL(request.url);
    if(request.method==="GET"){
      const projectId=url.searchParams.get("projectId")||"";
      await verifyProjectOwnership(auth.uid,projectId,auth.token,env);
      return json({connections:await listDeployConnections(env,auth.uid,projectId),history:await listProjectDeploymentHistory(env,auth.uid,projectId)},200,cors);
    }
    if(request.method!=="POST")return json({error:"Método não permitido."},405,cors);
    const length=Number(request.headers.get("Content-Length")||0);
    if(length>15000000)return json({error:"O pedido ultrapassa o limite de 15 MB."},413,cors);
    const raw=await request.text();
    if(raw.length>15000000)return json({error:"O pedido ultrapassa o limite de 15 MB."},413,cors);
    let body;
    try{body=JSON.parse(raw);}catch(_){return json({error:"O pedido não contém JSON válido."},400,cors);}
    const projectId=String(body.projectId||"");
    const provider=String(body.provider||"");
    await verifyProjectOwnership(auth.uid,projectId,auth.token,env);
    if(!["cloudflare","netlify","vercel","render"].includes(provider))return json({error:"Fornecedor de Deploy inválido."},400,cors);
    if(body.action==="connect"){
      const credentials=deployValidateTarget(provider,body.credentials||{});
      const result=await saveDeployConnection(env,auth.uid,projectId,provider,credentials);
      return json({connection:result,connections:await listDeployConnections(env,auth.uid,projectId)},200,cors);
    }
    if(body.action==="retest"){
      const result=await retestDeployConnection(env,auth.uid,projectId,provider);
      return json({connection:result,connections:await listDeployConnections(env,auth.uid,projectId)},200,cors);
    }
    if(body.action==="disconnect"){
      await env.CONNECTIONS.prepare("DELETE FROM project_deploy_connections WHERE user_id=? AND project_id=? AND provider=?")
        .bind(auth.uid,projectId,provider).run();
      return json({disconnected:true,connections:await listDeployConnections(env,auth.uid,projectId)},200,cors);
    }
    if(body.action==="deploy"){
      const connection=await getDeployConnection(env,auth.uid,projectId,provider);
      const environment=body.environment==="production"?"production":"preview";
      const branch=String(body.branchName||"main").slice(0,100);
      const projectName=String(body.projectName||"Projecto LUZACODE").slice(0,100);
      let result;
      if(provider==="render"){
        result=await deployToRender(connection.credentials);
      }else{
        const files=validateDeployFiles(body.files);
        if(provider==="cloudflare")result=await deployToCloudflare(env,connection.credentials,files,environment,projectName);
        else if(provider==="netlify")result=await deployToNetlify(connection.credentials,files,environment);
        else if(provider==="vercel")result=await deployToVercel(connection.credentials,files,environment);
      }
      const record=await recordProjectDeployment(env,auth.uid,projectId,provider,connection.row.target_name,environment,branch,result);
      return json({deployment:record,history:await listProjectDeploymentHistory(env,auth.uid,projectId)},200,cors);
    }
    return json({error:"Acção de Deploy não reconhecida."},400,cors);
  }catch(error){
    const message=String(error&&error.message||"");
    const status=/Inicie sessão|sessão expirou|sessão da conta/i.test(message)?401:
      /não está associado|não autorizou|não é válido|propriedade/i.test(message)?403:400;
    return json({error:message||"Não foi possível concluir a operação de Deploy."},status,cors);
  }
}

async function handleRequest(context) {
  const requestPath=new URL(context.request.url).pathname;
  if(requestPath==="/api/deploy")return handleDeployRequest(context,corsHeaders(context.request));
  const request = context.request;
  const env = context.env;
  const cors = corsHeaders(request);
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (request.headers.get("Origin") && !cors["Access-Control-Allow-Origin"]) return json({ error: "Origem não autorizada." }, 403, cors);
  if (!env.CONNECTIONS || !env.DATABASE_ENCRYPTION_KEY || !env.SUPABASE_URL || !env.SUPABASE_PUBLISHABLE_KEY) return json({ error: "O serviço seguro de bases de dados ainda não foi configurado." }, 503, cors);
  try {
    const auth = await verifySupabaseToken(request,env);
    if (request.method === "GET") {
      const projectId = new URL(request.url).searchParams.get("projectId") || "";
      await verifyProjectOwnership(auth.uid, projectId, auth.token, env);
      const connections = await listConnections(env, auth.uid, projectId);
      return json({ connections: connections }, 200, cors);
    }
    if (request.method !== "POST") return json({ error: "Método não permitido." }, 405, cors);
    const length = Number(request.headers.get("Content-Length") || 0);
    if (length > 14000) return json({ error: "O pedido excede o tamanho permitido." }, 413, cors);
    const bodyText = await request.text();
    if (bodyText.length > 14000) return json({ error: "O pedido excede o tamanho permitido." }, 413, cors);
    let body;
    try { body = JSON.parse(bodyText); } catch (_) { return json({ error: "O pedido não contém JSON válido." }, 400, cors); }
    const projectId = String(body.projectId || "");
    const provider = String(body.provider || "");
    await verifyProjectOwnership(auth.uid, projectId, auth.token, env);
    if (body.action === "connect") {
      const result = await connectProvider(env, auth.uid, projectId, provider, body.credentials || {});
      return json({ connection: result, connections: await listConnections(env, auth.uid, projectId) }, 200, cors);
    }
    if (body.action === "retest") {
      const result = await retestProvider(env, auth.uid, projectId, provider);
      return json({ connection: result, connections: await listConnections(env, auth.uid, projectId) }, 200, cors);
    }
    if (body.action === "disconnect") {
      if (!["supabase", "firebase", "neon", "mongodb"].includes(provider)) return json({ error: "Fornecedor inválido." }, 400, cors);
      await env.CONNECTIONS.prepare(
        "DELETE FROM project_database_connections WHERE user_id = ? AND project_id = ? AND provider = ?"
      ).bind(auth.uid, projectId, provider).run();
      return json({ disconnected: true, connections: await listConnections(env, auth.uid, projectId) }, 200, cors);
    }
    return json({ error: "Acção não reconhecida." }, 400, cors);
  } catch (error) {
    const message = String(error && error.message || "");
    const status = /Inicie sessão|sessão expirou|sessão da conta/i.test(message) ? 401 :
      /não está associado|não autorizou|não é válido|propriedade/i.test(message) ? 403 : 400;
    return json({ error: message || "Não foi possível concluir a operação." }, status, cors);
  }
}

export default { async fetch(request, env) { return handleRequest({ request, env }); } };
