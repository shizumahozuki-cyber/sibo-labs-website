/** Builds the websites in showcases/ and copies them to public/showcases, so they are served at /showcases/. */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const from = path.join(root, "showcases"), to = path.join(root, "public", "showcases");

// Hosts set private NEXT_ variables for the main build. They would turn these static exports into server builds.
const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith("NEXT_") || k.startsWith("NEXT_PUBLIC_")));
const run = (...args) => {
  const { status } = spawnSync("npm", args, { cwd: from, stdio: "inherit", shell: process.platform === "win32", env: { ...env, SHOWCASES_BASE: "/showcases" } });
  if (status !== 0) process.exit(status ?? 1);
};

if (!fs.existsSync(path.join(from, "node_modules"))) run("ci", "--include=dev", "--no-audit", "--no-fund");
run("run", "build");
fs.rmSync(to, { recursive: true, force: true });
fs.cpSync(path.join(from, "dist"), to, { recursive: true });
console.log("Copied to public/showcases");
