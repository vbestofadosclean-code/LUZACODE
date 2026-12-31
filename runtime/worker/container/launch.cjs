const fs = require("node:fs");
const path = require("node:path");
const { spawn } = require("node:child_process");

const encoded = process.argv[2] || "";
if (!encoded || encoded.length > 12000) {
  process.stderr.write("Missing or oversized launch configuration.\n");
  process.exit(2);
}

let config;
try {
  config = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
} catch {
  process.stderr.write("Invalid launch configuration.\n");
  process.exit(2);
}

if (!config || !Array.isArray(config.argv) || config.argv.length < 1 ||
    config.argv.length > 24 || config.argv.some((part) => typeof part !== "string" || part.length > 512)) {
  process.stderr.write("Invalid process arguments.\n");
  process.exit(2);
}

const allowedNpm = config.argv[0] === "npm";
const allowedExpoStatic = config.argv[0] === "node" && config.argv[1] === "/opt/luzacode/static-preview.cjs";
if (!allowedNpm && !allowedExpoStatic) {
  process.stderr.write("The runtime launcher only accepts approved package-manager commands.\n");
  process.exit(2);
}

const cwd = path.resolve(config.cwd || "/workspace");
if (cwd !== "/workspace") {
  process.stderr.write("Invalid working directory.\n");
  process.exit(2);
}

const env = Object.fromEntries(
  Object.entries(config.env || {}).filter(([key, value]) =>
    /^[A-Z0-9_]{1,80}$/.test(key) &&
    typeof value === "string" &&
    value.length <= 1024
  )
);

const logPath = "/tmp/luzacode-preview.log";
const pidPath = "/tmp/luzacode-preview.pid";
const log = fs.openSync(logPath, "a");
const child = spawn(config.argv[0], config.argv.slice(1), {
  cwd,
  env: { ...process.env, ...env },
  detached: true,
  stdio: ["ignore", log, log]
});

child.once("error", (error) => {
  fs.writeFileSync(logPath, String(error && error.message || error) + "\n");
  process.exitCode = 1;
});
child.once("spawn", () => {
  fs.writeFileSync(pidPath, String(child.pid));
  child.unref();
  fs.closeSync(log);
  process.stdout.write("Preview process started.\n");
});
