/** Starts the index and all six sites together. usage: node tools/dev.mjs [slug ...] */
import { spawn } from "node:child_process"; import path from "node:path"; import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const ports = { index: 3100, "atelier-form": 3101, nexora: 3102, "maison-solene": 3103, "playform-studio": 3104, "novacare-dental": 3105, "vantor-automotive": 3106 };
const only = process.argv.slice(2); const running = [];
for (const [slug, port] of Object.entries(ports)) {
  if (only.length && !only.includes(slug)) continue;
  const p = spawn("npx", ["next", "dev", "-p", String(port)], { cwd: path.join(root, slug), shell: process.platform === "win32", env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" } }); running.push(p);
  for (const s of [p.stdout, p.stderr]) s.on("data", (d) => String(d).split("\n").filter((l) => l.trim()).forEach((l) => console.log(`${slug.padEnd(18)} ${l}`)));
  console.log(`${slug.padEnd(18)} http://localhost:${port}`);
}
const stop = () => { running.forEach((p) => p.kill()); process.exit(); }; process.on("SIGINT", stop); process.on("SIGTERM", stop);
