/**
 * Production build: seven static Next.js exports merged into dist/.
 *
 * SHOWCASES_BASE  folder on the final domain. "/showcases" by default; use "" when the collection has its own domain.
 * NEXT_PUBLIC_MAIN_SITE  where "Back to Sibo Labs" leads. "/" by default.
 * NEXT_PUBLIC_FORM_ENDPOINT  optional: makes every form post JSON there instead of showing the demo answer.
 *
 * usage: node tools/build.mjs [slug ...]
 */
import { spawnSync } from "node:child_process"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url))), dist = path.join(root, "dist");
const base = (process.env.SHOWCASES_BASE ?? "/showcases").replace(/\/$/, "");
const all = ["index", "atelier-form", "nexora", "maison-solene", "playform-studio", "novacare-dental", "vantor-automotive"]; const picked = process.argv.slice(2); const sites = picked.length ? picked : all;
if (!picked.length) fs.rmSync(dist, { recursive: true, force: true });

for (const slug of sites) {
  const own = slug === "index" ? base : `${base}/${slug}`;
  const run = spawnSync("npx", ["next", "build"], { cwd: path.join(root, slug), stdio: "inherit", shell: process.platform === "win32", env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1", NEXT_PUBLIC_BASE_PATH: own, NEXT_PUBLIC_SHOWCASES_ROOT: base } });
  if (run.status) process.exit(run.status ?? 1);
  fs.cpSync(path.join(root, slug, "out"), slug === "index" ? dist : path.join(dist, slug), { recursive: true });
}
console.log(`\nReady in showcases/dist, to be served at ${base || "/"}`);
