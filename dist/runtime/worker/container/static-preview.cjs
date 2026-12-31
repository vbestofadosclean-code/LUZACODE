const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve("/workspace/dist");
const PORT = 4173;
const MIME = {
  ".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".mjs":"text/javascript; charset=utf-8",
  ".css":"text/css; charset=utf-8",".json":"application/json; charset=utf-8",".svg":"image/svg+xml",
  ".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp",".gif":"image/gif",
  ".ico":"image/x-icon",".woff":"font/woff",".woff2":"font/woff2",".ttf":"font/ttf",".map":"application/json"
};
const CSP="default-src 'self' data: blob:; img-src 'self' data: blob: https:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self' https: wss:; frame-ancestors 'self' https://luzacode-preview.pages.dev https://*.luzacode-preview.pages.dev";

function send(res,status,message){
  res.writeHead(status,{"content-type":"text/plain; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff"});
  res.end(message);
}
async function resolveInsideRoot(candidate){
  const resolved=await fs.promises.realpath(candidate);
  if(resolved!==ROOT&&!resolved.startsWith(ROOT+path.sep))throw new Error("path outside root");
  return resolved;
}
const server=http.createServer(async(req,res)=>{
  if(req.url==="/health"){
    res.writeHead(200,{"content-type":"application/json","cache-control":"no-store"});res.end('{"ok":true,"service":"luzacode-expo-web-preview"}');return;
  }
  if(req.method!=="GET"&&req.method!=="HEAD")return send(res,405,"Method not allowed");
  let pathname;
  try{pathname=decodeURIComponent(new URL(req.url||"/","http://localhost").pathname);}catch{return send(res,400,"Invalid path");}
  if(pathname.includes("\\")||pathname.includes("\0")||pathname.split("/").some(part=>part===".."))return send(res,400,"Invalid path");
  const relative=pathname.replace(/^\/+/, "")||"index.html";
  const candidate=path.resolve(ROOT,relative);
  if(candidate!==ROOT&&!candidate.startsWith(ROOT+path.sep))return send(res,400,"Invalid path");
  try{
    let resolved=await resolveInsideRoot(candidate);
    if((await fs.promises.stat(resolved)).isDirectory())resolved=await resolveInsideRoot(path.join(resolved,"index.html"));
    const stat=await fs.promises.stat(resolved);
    res.writeHead(200,{"content-type":MIME[path.extname(resolved).toLowerCase()]||"application/octet-stream","content-length":String(stat.size),"cache-control":"no-store","x-content-type-options":"nosniff","content-security-policy":CSP});
    if(req.method==="HEAD")return res.end();
    const stream=fs.createReadStream(resolved);stream.pipe(res);
    stream.on("error",()=>{if(!res.headersSent)send(res,500,"File read error");else res.destroy();});
  }catch{
    try{
      const indexFile=await resolveInsideRoot(path.join(ROOT,"index.html"));
      const stat=await fs.promises.stat(indexFile);
      res.writeHead(200,{"content-type":"text/html; charset=utf-8","content-length":String(stat.size),"cache-control":"no-store","x-content-type-options":"nosniff","content-security-policy":CSP});
      if(req.method==="HEAD")return res.end();
      fs.createReadStream(indexFile).pipe(res);
    }catch{send(res,404,"Preview build not found");}
  }
});
server.listen(PORT,"0.0.0.0",()=>process.stdout.write("LUZACODE static preview listening on "+PORT+"\n"));
