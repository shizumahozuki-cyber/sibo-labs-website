/**
 * Opens the admin dashboard locally, without signing in, on a private database that is empty at every start.
 * It never touches the real data. usage: npm run dev:admin
 */
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { NetlifyDB } from "@netlify/database-dev";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const db = new NetlifyDB();
const url = await db.start();
await db.applyMigrations(path.join(root, "netlify", "database", "migrations"));
const port = process.env.PORT ?? "3000";
console.log(`Dashboard: http://localhost:${port}/app/admin`);
const app = spawn("npx", ["next", "dev", "-p", port], { cwd: root, stdio: "inherit", shell: process.platform === "win32", env: { ...process.env, NETLIFY_DB_URL: url, PORTAL_PREVIEW: "1" } });
const stop = async () => { app.kill(); await db.stop(); process.exit(); };
app.on("exit", stop); process.on("SIGINT", stop); process.on("SIGTERM", stop);
