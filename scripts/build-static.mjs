import { createHash } from "node:crypto";
import { spawn } from "node:child_process";
import { access, readdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

const projectRoot = process.cwd();
const nextCli = resolve(projectRoot, "node_modules/next/dist/bin/next");

await access(nextCli);

const buildProcess = spawn(process.execPath, [nextCli, "build"], {
  cwd: projectRoot,
  stdio: "inherit",
  env: process.env,
});

const buildExitCode = await new Promise((resolveExit, reject) => {
  buildProcess.once("error", reject);
  buildProcess.once("exit", (code) => resolveExit(code ?? 1));
});

if (buildExitCode !== 0) process.exit(buildExitCode);

const outputDirectory = resolve(projectRoot, "dist");
const staticPages = [];

async function collectHtml(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) {
      await collectHtml(fullPath);
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      staticPages.push(fullPath);
    }
  }
}

await collectHtml(outputDirectory);

const inlineScriptPattern = /<script\b(?![^>]*\bsrc\s*=)[^>]*>([\s\S]*?)<\/script>/gi;
const scriptHashes = new Set();

for (const pagePath of staticPages) {
  const html = await readFile(pagePath, "utf8");
  for (const match of html.matchAll(inlineScriptPattern)) {
    if (!match[1]) continue;
    const digest = createHash("sha256").update(match[1], "utf8").digest("base64");
    scriptHashes.add("'sha256-" + digest + "'");
  }
}

if (!staticPages.length || !scriptHashes.size) {
  throw new Error("Não encontrei páginas HTML exportadas ou scripts inline para atualizar a política CSP.");
}

const policy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "script-src 'self' " + [...scriptHashes].sort().join(" "),
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data:",
  "connect-src 'self'",
  "upgrade-insecure-requests",
].join("; ");

const renderConfigPath = resolve(projectRoot, "render.yaml");
const renderConfig = await readFile(renderConfigPath, "utf8");
const cspLine = /(name: Content-Security-Policy\r?\n\s*value: )(?:__CSP_POLICY__|"(?:[^"\\]|\\.)*")/;
if (!cspLine.test(renderConfig)) {
  throw new Error("O campo Content-Security-Policy não foi encontrado em render.yaml.");
}

await writeFile(renderConfigPath, renderConfig.replace(cspLine, (_match, prefix) => prefix + JSON.stringify(policy)), "utf8");
console.log("Atualizei a CSP com " + scriptHashes.size + " hashes para " + staticPages.length + " arquivos HTML estáticos.");
