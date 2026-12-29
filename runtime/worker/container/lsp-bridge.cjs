const http = require("node:http");
const { spawn } = require("node:child_process");
const { WebSocketServer } = require("/opt/luzacode/node_modules/ws");

const PORT = 9002;
const MAX_MESSAGE_BYTES = 1024 * 1024;
const MAX_BUFFER_BYTES = 4 * 1024 * 1024;

const COMMANDS = {
  javascript: ["typescript-language-server", ["--stdio"]],
  typescript: ["typescript-language-server", ["--stdio"]],
  html: ["vscode-html-language-server", ["--stdio"]],
  css: ["vscode-css-language-server", ["--stdio"]],
  json: ["vscode-json-language-server", ["--stdio"]],
  python: ["pyright-langserver", ["--stdio"]]
};

const server = http.createServer((request, response) => {
  if (request.url === "/health") {
    response.writeHead(200, { "content-type": "application/json", "cache-control": "no-store" });
    response.end(JSON.stringify({ ok: true, service: "luzacode-lsp-bridge" }));
    return;
  }
  response.writeHead(404);
  response.end("Not found");
});

const webSockets = new WebSocketServer({
  noServer: true,
  maxPayload: MAX_MESSAGE_BYTES,
  perMessageDeflate: false
});

server.on("upgrade", (request, socket, head) => {
  const pathname = new URL(request.url || "/", "http://localhost").pathname;
  const language = pathname.replace(/^\/+|\/+$/g, "");
  if (!Object.prototype.hasOwnProperty.call(COMMANDS, language)) {
    socket.destroy();
    return;
  }
  webSockets.handleUpgrade(request, socket, head, (webSocket) => {
    webSockets.emit("connection", webSocket, request, language);
  });
});

webSockets.on("connection", (webSocket, _request, language) => {
  const [command, args] = COMMANDS[language];
  const child = spawn(command, args, {
    cwd: "/workspace",
    env: { ...process.env, NODE_OPTIONS: "--max-old-space-size=384" },
    stdio: ["pipe", "pipe", "ignore"]
  });

  let stdoutBuffer = Buffer.alloc(0);
  let closed = false;

  function closeSession(code = 1011, reason = "Language server stopped") {
    if (closed) return;
    closed = true;
    try { child.kill("SIGTERM"); } catch {}
    if (webSocket.readyState === webSocket.OPEN) {
      try { webSocket.close(code, reason.slice(0, 120)); } catch {}
    }
  }

  child.once("error", () => closeSession(1011, "Language server unavailable"));
  child.once("exit", (code) => {
    if (code !== 0 && !closed) closeSession(1011, "Language server exited");
  });

  child.stdout.on("data", (chunk) => {
    if (closed) return;
    stdoutBuffer = Buffer.concat([stdoutBuffer, Buffer.from(chunk)]);
    if (stdoutBuffer.length > MAX_BUFFER_BYTES) {
      closeSession(1009, "Language server response too large");
      return;
    }

    while (true) {
      const boundary = stdoutBuffer.indexOf("\r\n\r\n");
      if (boundary < 0) break;
      const header = stdoutBuffer.subarray(0, boundary).toString("ascii");
      const match = /(?:^|\r\n)Content-Length:\s*(\d+)/i.exec(header);
      if (!match) {
        closeSession(1011, "Invalid language server frame");
        return;
      }
      const length = Number(match[1]);
      if (!Number.isSafeInteger(length) || length < 0 || length > MAX_MESSAGE_BYTES) {
        closeSession(1009, "Language server message too large");
        return;
      }
      const frameEnd = boundary + 4 + length;
      if (stdoutBuffer.length < frameEnd) break;
      const payload = stdoutBuffer.subarray(boundary + 4, frameEnd);
      stdoutBuffer = stdoutBuffer.subarray(frameEnd);
      if (webSocket.readyState === webSocket.OPEN) {
        webSocket.send(payload.toString("utf8"));
      }
    }
  });

  webSocket.on("message", (message, isBinary) => {
    if (closed || isBinary || !child.stdin.writable) return;
    const content = Buffer.from(message);
    if (!content.length || content.length > MAX_MESSAGE_BYTES) {
      closeSession(1009, "Request too large");
      return;
    }
    let parsed;
    try {
      parsed = JSON.parse(content.toString("utf8"));
    } catch {
      closeSession(1007, "Invalid JSON-RPC message");
      return;
    }
    if (!parsed || typeof parsed !== "object" || typeof parsed.method !== "string" ||
        parsed.method.length > 160) {
      closeSession(1007, "Invalid JSON-RPC request");
      return;
    }
    const header = Buffer.from("Content-Length: " + content.length + "\r\n\r\n", "ascii");
    child.stdin.write(Buffer.concat([header, content]));
  });

  webSocket.once("close", () => closeSession());
  webSocket.once("error", () => closeSession());
});

server.listen(PORT, "0.0.0.0", () => {
  process.stdout.write("LUZACODE LSP bridge listening on " + PORT + "\n");
});
