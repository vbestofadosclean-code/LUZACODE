import { connect } from "cloudflare:sockets";

const FIREBASE_PROJECT_ID = "luzacode-5ed59";
const encoder = new TextEncoder();
const decoder = new TextDecoder();
let jwksCache = null;
let jwksCachedAt = 0;
let mongoRequestId = 1;

function json(data, status, cors) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: Object.assign({
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff"
    }, cors || {})
  });
}

function corsHeaders(request) {
  const origin = request.headers.get("Origin") || "";
  const allowed = origin === "https://luzacode-preview.pages.dev" ||
    origin === "https://fase-4-bases-dados.luzacode-preview.pages.dev" ||
    origin.endsWith(".luzacode-preview.pages.dev") ||
    origin === "http://localhost:8788" ||
    origin === "http://127.0.0.1:8788";
  if (!origin || !allowed) return { "Vary": "Origin" };
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Authorization, Content-Type",
    "Access-Control-Max-Age": "600",
    "Vary": "Origin"
  };
}

function b64urlToBytes(value) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - normalized.length % 4) % 4);
  const raw = atob(padded);
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

function bytesToB64(value) {
  let raw = "";
  for (let i = 0; i < value.length; i++) raw += String.fromCharCode(value[i]);
  return btoa(raw);
}

function decodeJwtPart(value) {
  return JSON.parse(decoder.decode(b64urlToBytes(value)));
}

async function getFirebaseJwks() {
  if (jwksCache && Date.now() - jwksCachedAt < 45 * 60 * 1000) return jwksCache;
  const response = await fetch("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com", {
    headers: { "accept": "application/json" },
    cf: { cacheTtl: 2400, cacheEverything: true }
  });
  if (!response.ok) throw new Error("Não foi possível validar a sessão da conta.");
  const data = await response.json();
  if (!Array.isArray(data.keys)) throw new Error("Não foi possível validar a sessão da conta.");
  jwksCache = data.keys;
  jwksCachedAt = Date.now();
  return jwksCache;
}

async function verifyFirebaseToken(request) {
  const header = request.headers.get("Authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  if (!token || token.length > 5000) throw new Error("Inicie sessão novamente no LUZACODE.");
  const pieces = token.split(".");
  if (pieces.length !== 3) throw new Error("A sessão da conta não é válida.");
  const jwtHeader = decodeJwtPart(pieces[0]);
  const claims = decodeJwtPart(pieces[1]);
  if (jwtHeader.alg !== "RS256" || !jwtHeader.kid) throw new Error("A sessão da conta não é válida.");
  const now = Math.floor(Date.now() / 1000);
  if (claims.aud !== FIREBASE_PROJECT_ID ||
      claims.iss !== "https://securetoken.google.com/" + FIREBASE_PROJECT_ID ||
      !claims.sub || claims.sub.length > 128 ||
      !claims.exp || claims.exp < now - 30 ||
      !claims.iat || claims.iat > now + 60 ||
      !claims.auth_time || claims.auth_time > now + 60) {
    throw new Error("A sessão expirou. Entre novamente no LUZACODE.");
  }
  const jwks = await getFirebaseJwks();
  const jwk = jwks.find(function (item) { return item.kid === jwtHeader.kid; });
  if (!jwk) {
    jwksCache = null;
    throw new Error("A chave de sessão mudou. Entre novamente no LUZACODE.");
  }
  const key = await crypto.subtle.importKey(
    "jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]
  );
  const verified = await crypto.subtle.verify(
    "RSASSA-PKCS1-v1_5", key, b64urlToBytes(pieces[2]), encoder.encode(pieces[0] + "." + pieces[1])
  );
  if (!verified) throw new Error("A sessão da conta não é válida.");
  return { uid: claims.sub, token: token };
}

async function verifyProjectOwnership(uid, projectId, token) {
  if (!projectId || projectId.length > 160 || /[\/?#]/.test(projectId)) {
    throw new Error("O projecto seleccionado não é válido.");
  }
  const path = "https://firestore.googleapis.com/v1/projects/" + FIREBASE_PROJECT_ID +
    "/databases/(default)/documents/users/" + encodeURIComponent(uid) +
    "/projects/" + encodeURIComponent(projectId);
  const response = await fetch(path, {
    headers: { "Authorization": "Bearer " + token, "accept": "application/json" },
    signal: AbortSignal.timeout(9000)
  });
  if (response.status === 404) throw new Error("Este projecto ainda não está sincronizado com a sua conta.");
  if (response.status === 401 || response.status === 403) throw new Error("O Firebase não autorizou o acesso a este projecto. Verifique as regras do Firestore.");
  if (!response.ok) throw new Error("Não foi possível confirmar a propriedade deste projecto.");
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
  if (projectId === FIREBASE_PROJECT_ID) throw new Error("Este é o Firebase interno do LUZACODE. Escolha outro projecto para evitar misturar dados.");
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

async function handleRequest(context) {
  const request = context.request;
  const env = context.env;
  const cors = corsHeaders(request);
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (request.headers.get("Origin") && !cors["Access-Control-Allow-Origin"]) return json({ error: "Origem não autorizada." }, 403, cors);
  if (!env.CONNECTIONS || !env.DATABASE_ENCRYPTION_KEY) return json({ error: "O serviço seguro de bases de dados ainda não foi configurado." }, 503, cors);
  try {
    const auth = await verifyFirebaseToken(request);
    if (request.method === "GET") {
      const projectId = new URL(request.url).searchParams.get("projectId") || "";
      await verifyProjectOwnership(auth.uid, projectId, auth.token);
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
    await verifyProjectOwnership(auth.uid, projectId, auth.token);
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
      /não está sincronizado|não autorizou|não é válido|propriedade/i.test(message) ? 403 : 400;
    return json({ error: message || "Não foi possível concluir a operação." }, status, cors);
  }
}

export default { async fetch(request, env) { return handleRequest({ request, env }); } };
