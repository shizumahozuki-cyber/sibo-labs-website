/** Serves a built folder the way a static host would. usage: node tools/serve.mjs [folder] [base] [port] */
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const [dir = "dist", base = "/showcases", port = "3190"] = process.argv.slice(2); const folder = path.resolve(root, dir);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2", ".mp4": "video/mp4", ".json": "application/json", ".txt": "text/plain; charset=utf-8", ".glb": "model/gltf-binary" };
http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url ?? "/", "http://x").pathname); if (!url.startsWith(base)) { res.writeHead(302, { location: `${base}/` }).end(); return; }
  let file = path.join(folder, url.slice(base.length)); if (!file.startsWith(folder)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) { if (!url.endsWith("/")) { res.writeHead(308, { location: `${url}/` }).end(); return; } file = path.join(file, "index.html"); }
  const slug = url.slice(base.length).split("/")[1] ?? ""; const lost = [path.join(folder, slug, "404.html"), path.join(folder, "404.html")].find((f) => fs.existsSync(f)); const ok = fs.existsSync(file); if (!ok && !lost) { res.writeHead(404).end(); return; }
  const send = ok ? file : lost; const size = fs.statSync(send).size; const range = /bytes=(\d+)-(\d*)/.exec(req.headers.range ?? "");
  if (range) { const a = +range[1], b = range[2] ? +range[2] : size - 1; res.writeHead(206, { "content-type": types[path.extname(send)] ?? "application/octet-stream", "content-range": `bytes ${a}-${b}/${size}`, "accept-ranges": "bytes", "content-length": b - a + 1 }); fs.createReadStream(send, { start: a, end: b }).pipe(res); return; }
  res.writeHead(ok ? 200 : 404, { "content-type": types[path.extname(send)] ?? "application/octet-stream", "content-length": size, "accept-ranges": "bytes" }); fs.createReadStream(send).pipe(res);
}).listen(+port, () => console.log(`http://localhost:${port}${base}/`));
