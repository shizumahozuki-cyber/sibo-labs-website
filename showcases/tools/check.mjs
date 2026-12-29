/**
 * Checks the built collection in dist/: every link, picture, font and script resolves, every page has one h1, a title and a
 * description, ids are unique, pictures have alt text and form fields have labels. usage: node tools/check.mjs [folder] [base]
 */
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url))); const [dir = "dist", base = "/showcases"] = process.argv.slice(2); const folder = path.resolve(root, dir);
const pages = fs.readdirSync(folder, { recursive: true }).filter((f) => f.endsWith(".html")); const bad = []; let links = 0, files = 0; const seen = new Map();
const text = (s) => s.replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").trim();
const exists = (url) => { if (seen.has(url)) return seen.get(url); let ok = false; if (url === base || url.startsWith(`${base}/`)) { const rel = decodeURIComponent(url.slice(base.length)); const f = path.join(folder, rel); ok = fs.existsSync(f) && (fs.statSync(f).isFile() || (rel.endsWith("/") && fs.existsSync(path.join(f, "index.html")))); } seen.set(url, ok); return ok; };
for (const page of pages) {
  const html = fs.readFileSync(path.join(folder, page), "utf8"); const body = html.replace(/<script[\s\S]*?<\/script>/g, ""); const say = (m) => bad.push(`${page}: ${m}`); const lost = /(^|\/)(404|_not-found)/.test(page);
  const h1 = (body.match(/<h1[\s>]/g) ?? []).length; if (h1 !== 1) say(`${h1} h1 elements`);
  if (!/<title>[^<]{4,}<\/title>/.test(html)) say("no title"); if (!lost && !/<meta name="description" content="[^"]{20,}"/.test(html)) say("no description"); if (!/<html[^>]+lang="/.test(html)) say("no language");
  const ids = [...body.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]); const twice = [...new Set(ids.filter((x, i) => ids.indexOf(x) !== i))]; if (twice.length) say(`repeated ids: ${twice.join(", ")}`);
  for (const m of body.matchAll(/<a\s[^>]*?href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)) { links++; const [tag, raw, inner] = m; const url = raw.replace(/&amp;/g, "&"); if (url.startsWith("#")) { if (url.length > 1 && !ids.includes(url.slice(1))) say(`anchor ${url} has no target`); } else if (url.startsWith("/")) { const clean = url.split(/[?#]/)[0]; if (clean.startsWith(base) ? !exists(clean) : false) say(`dead link ${url}`); } else if (!/^(https?:|mailto:|tel:)/.test(url)) say(`odd link ${url}`); if (!text(inner) && !/aria-label="[^"]+"/.test(tag) && !/alt="[^"]+"/.test(inner)) say(`link without a name: ${url}`); }
  for (const m of body.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)) if (!text(m[2]) && !/aria-label="[^"]+"/.test(m[1])) say("button without a name");
  for (const m of body.matchAll(/<img\b([^>]*)>/g)) if (!/\salt="/.test(m[1])) say("picture without alt");
  for (const m of body.matchAll(/<(input|select|textarea)\b([^>]*)>/g)) { if (/type="(hidden|radio|checkbox)"/.test(m[2])) continue; const id = /\sid="([^"]+)"/.exec(m[2])?.[1]; const wrapped = body.lastIndexOf("<label", m.index) > body.lastIndexOf("</label>", m.index); if (!wrapped && !/aria-label(ledby)?="/.test(m[2]) && !(id && body.includes(`for="${id}"`))) say(`field without a label: ${id ?? m[0].slice(0, 80)}`); }
  for (const m of html.matchAll(/(?:src|href|poster)="(\/[^"]+\.(?:js|css|webp|svg|woff2|png|jpg|mp4|ico)[^"]*)"/g)) { files++; if (!exists(m[1].split("?")[0])) say(`missing file ${m[1]}`); }
  for (const m of body.matchAll(/srcset="([^"]+)"/gi)) for (const p of m[1].split(",")) { files++; const u = p.trim().split(" ")[0]; if (!exists(u)) say(`missing picture ${u}`); }
}
console.log(`${pages.length} pages, ${links} links, ${files} file references`); if (bad.length) { console.log([...new Set(bad)].join("\n")); process.exit(1); } console.log("No problems found");
