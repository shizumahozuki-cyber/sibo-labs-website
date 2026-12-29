/**
 * Portable preview: the same pages and components as the Next.js sites, bundled so that everything
 * works from any folder or static host without server rules. Output: preview/dist (index plus six folders).
 * It keeps the number of files low: one script per site plus one for its 3D, and at most two sizes of each picture.
 * usage: node preview/build.mjs [slug ...]
 */
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
import { build } from "vite"; import react from "@vitejs/plugin-react"; import tailwind from "@tailwindcss/vite";

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.dirname(here), dist = path.join(here, "dist");
const sites = {
  index: ["Six directions | Sibo Labs showcases", "#081321", "Sibo Labs showcase index: six working demonstration websites in six design styles (minimalist architecture, futuristic AI, luxury resort, creative studio, dental clinic, electric car in 3D), with previews and a tool to find the closest style."],
  "atelier-form": ["Atelier Form | Architecture and interior design", "#ffffff", "Demonstration website for a fictional architecture studio: projects, drawings, services and contact."],
  nexora: ["Nexora | Powering the next era with AI", "#04060f", "Demonstration website for a fictional AI company with a real-time 3D core and working product demos."],
  "maison-solene": ["Maison Soléne", "#0d0b09", "Demonstration website for a fictional luxury resort with villas, dining, gallery and a reservation flow."],
  "playform-studio": ["Playform Studio | Ideas in motion", "#0c0a12", "Demonstration website for a fictional creative studio with a 3D bust, draggable posters and playable projects."],
  "novacare-dental": ["Novacare Dental", "#ffffff", "Demonstration website for a fictional dental clinic with services, dentists, FAQs and an appointment flow."],
  "vantor-automotive": ["Vantor | Drive the future", "#000000", "Demonstration website for a fictional electric car brand with a real-time 3D scroll film, configurator and performance tools."],
};
const only = process.argv.slice(2);

/** Fontsource ships every script; the texts here need Latin only. */
const latinOnly = { name: "latin-only", enforce: "pre", transform(code, id) { const file = id.split("?")[0]; if (!/@fontsource/.test(file) || !file.endsWith(".css")) return; return code.split(/(?=@font-face)/).filter((f) => !/files\/[\w-]+-(latin-ext|vietnamese|cyrillic|cyrillic-ext|greek|greek-ext|hebrew|thai|devanagari|math|symbols\d*|extra|japanese)-/.test(f)).join(""); } };

/** The bundle is assembled in a work folder, so Tailwind has to be told where the real sources are. */
const sources = (src) => ({ name: "tailwind-sources", enforce: "pre", transform(code, id) { if (id.split("?")[0] === path.join(src, "app/globals.css")) return code.replace('@import "tailwindcss";', `@import "tailwindcss" source("${src}");\n@source "${path.join(root, "shared/src")}";`); } });

/** The largest picture, and the one below it where there are three or more. */
const few = (list) => { const w = list.split(",").map((n) => Number(n.trim())).filter(Boolean); return w.length > 2 ? w.slice(-2) : w.slice(-1); };
const fewerSizes = { name: "fewer-sizes", enforce: "pre", transform(code, id) { if (/\/data\/photos\.ts$/.test(id)) return code.replace(/widths: \[([^\]]*)\]/g, (_, l) => `widths: [${few(l).join(", ")}]`); } };
/** Picture files that belong to a size the preview does not use. */
const spare = (src) => { const file = path.join(src, "data/photos.ts"); if (!fs.existsSync(file)) return new Set(); return new Set([...fs.readFileSync(file, "utf8").matchAll(/src: "\/([^"]+)"[^}]*widths: \[([^\]]*)\]/g)].flatMap(([, name, l]) => { const keep = few(l); return l.split(",").map((n) => Number(n.trim())).filter((w) => w && !keep.includes(w)).map((w) => path.normalize(`${name}-${w}.webp`)); })); };
const heavy = /node_modules\/(three|@react-three|three-[\w-]+|maath|zustand|suspend-react|its-fine|react-use-measure|react-reconciler|@monogrid)\/|\/components\/(stage\/(scene|hall)|core-scene|bust-scene)\.tsx|\/lib\/(rig|shade)\.ts/;

for (const [slug, [title, color, about]] of Object.entries(sites)) {
  if (only.length && !only.includes(slug)) continue;
  const site = path.join(root, slug), src = path.join(site, "src"), out = slug === "index" ? dist : path.join(dist, slug), work = path.join(here, ".work", slug);
  fs.rmSync(work, { recursive: true, force: true }); fs.mkdirSync(work, { recursive: true });
  if (slug === "index") { for (const f of fs.existsSync(dist) ? fs.readdirSync(dist) : []) if (!(f in sites)) fs.rmSync(path.join(dist, f), { recursive: true }); } else fs.rmSync(out, { recursive: true, force: true });
  fs.writeFileSync(path.join(work, "index.html"), `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<title>${title}</title>\n<meta name="claude:search" content="${about}">\n<meta name="description" content="${about}">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<meta name="theme-color" content="${color}">\n<link rel="icon" href="./icon.svg" type="image/svg+xml">\n<style>html{background:${color}}</style>\n</head>\n<body>\n<div id="root"></div>\n<script type="module" src="./entry.tsx"></script>\n</body>\n</html>\n`);
  fs.writeFileSync(path.join(work, "entry.tsx"), `import ${JSON.stringify(path.join(here, "src/main.tsx"))};\n`);
  await build({
    root: work, base: "./", configFile: false, logLevel: "warn", publicDir: false,
    plugins: [latinOnly, fewerSizes, sources(src), react(), tailwind()],
    resolve: { alias: [{ find: /^@site\//, replacement: `${src}/` }, { find: /^@\//, replacement: `${src}/` }, { find: /^@showcases\/shared\//, replacement: `${path.join(root, "shared/src")}/` }, { find: "next/link", replacement: path.join(here, "src/link.tsx") }, { find: "next/navigation", replacement: path.join(here, "src/navigation.ts") }], dedupe: ["react", "react-dom", "three", "motion"] },
    define: { "process.env.NEXT_PUBLIC_PORTABLE": '"1"', "process.env.NEXT_PUBLIC_BASE_PATH": '"."', "process.env.NEXT_PUBLIC_SHOWCASES_ROOT": slug === "index" ? '"."' : '".."', "process.env.NEXT_PUBLIC_FORM_ENDPOINT": "undefined", "process.env.NEXT_PUBLIC_MAIN_SITE": "undefined" },
    server: { fs: { allow: [root] } },
    build: { outDir: out, emptyOutDir: false, assetsDir: "assets", target: "es2022", chunkSizeWarningLimit: 1500, reportCompressedSize: false, modulePreload: { polyfill: false }, rolldownOptions: { output: { codeSplitting: { groups: [{ name: "site", test: (id) => !heavy.test(id), priority: 2 }, { name: "scene", test: heavy, priority: 1 }] } } } },
  });
  fs.copyFileSync(path.join(src, "app/icon.svg"), path.join(out, "icon.svg"));
  const pub = path.join(site, "public"), skip = spare(src);
  if (fs.existsSync(pub)) for (const f of fs.readdirSync(pub, { recursive: true })) { const from = path.join(pub, f); if (fs.statSync(from).isDirectory() || skip.has(f)) continue; const to = path.join(out, f); fs.mkdirSync(path.dirname(to), { recursive: true }); if (f.endsWith(".glb")) fs.writeFileSync(`${to}.js`, `export default "${fs.readFileSync(from).toString("base64")}";\n`); else fs.copyFileSync(from, to); }
  const n = fs.readdirSync(out, { recursive: true }).map((f) => path.join(out, f)).filter((f) => fs.statSync(f).isFile() && (slug !== "index" || !Object.keys(sites).some((s) => s !== "index" && f.startsWith(path.join(dist, s)))));
  console.log(`${slug}: ${n.length} files, ${(n.reduce((s, f) => s + fs.statSync(f).size, 0) / 1e6).toFixed(1)} MB`);
}
fs.rmSync(path.join(here, ".work"), { recursive: true, force: true });
