import { Fragment, StrictMode, useEffect, useState, type ComponentType, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { metadata as base } from "@site/app/layout";
import { Shell } from "@site/components/shell";
import { NotFound } from "./navigation";
import { start, takeAnchor, usePath } from "./route";

type Meta = { title?: string | { default?: string; absolute?: string; template?: string } | null };
type Page = { default: (props: { params: Promise<Record<string, string>> }) => ReactNode | Promise<ReactNode>; metadata?: Meta; generateMetadata?: (p: { params: Promise<Record<string, string>> }) => Promise<Meta>; generateStaticParams?: () => Record<string, string>[] };

const files = import.meta.glob<Page>("@site/app/**/page.tsx");
const missing = import.meta.glob<{ default: ComponentType }>("@site/app/not-found.tsx", { eager: true });
const templates = import.meta.glob<{ default: ComponentType<{ children: ReactNode }> }>("@site/app/template.tsx", { eager: true });
const Missing = Object.values(missing)[0]?.default ?? (() => null);
const Template = Object.values(templates)[0]?.default;

/** Turns app/work/[slug]/page.tsx into a matcher for /work/moth/. */
const routes = Object.entries(files).map(([file, load]) => { const parts = (/\/app\/(.*)page\.tsx$/.exec(file)?.[1] ?? "").split("/").filter(Boolean); return { load, parts, fixed: parts.filter((p) => !p.startsWith("[")).length }; }).sort((a, b) => b.fixed - a.fixed);
function match(path: string) { const seg = path.split("/").filter(Boolean); for (const r of routes) { if (r.parts.length !== seg.length) continue; const params: Record<string, string> = {}; if (r.parts.every((p, i) => (p.startsWith("[") ? ((params[p.slice(1, -1)] = seg[i]), true) : p === seg[i]))) return { load: r.load, params }; } return null; }
const roots = new Set(routes.map((r) => r.parts[0] ?? ""));
start((path) => { const first = path.split("/").filter(Boolean)[0] ?? ""; return !!match(path) || (first !== "" && roots.has(first)); });

const plain = base as Meta; const wrap = typeof plain.title === "object" ? plain.title : null;
function name(meta?: Meta) { const t = meta?.title; if (!t) return wrap?.default ?? (typeof plain.title === "string" ? plain.title : ""); if (typeof t === "object") return t.absolute ?? t.default ?? ""; return wrap?.template ? wrap.template.replace("%s", t) : t; }

async function open(path: string): Promise<{ node: ReactNode; title: string }> {
  const m = match(path); if (!m) return { node: <Missing />, title: name({ title: "Not found" }) };
  try { const page = await m.load(); const params = Promise.resolve(m.params); const node = await page.default({ params }); const meta = page.generateMetadata ? await page.generateMetadata({ params }) : page.metadata; return { node, title: name(meta) }; }
  catch (e) { if (e instanceof NotFound) return { node: <Missing />, title: name({ title: "Not found" }) }; throw e; }
}

function App() {
  const path = usePath(); const [view, setView] = useState<{ path: string; node: ReactNode } | null>(null);
  useEffect(() => { let on = true; open(path).then(({ node, title }) => { if (!on) return; document.title = title; setView((old) => { if (old) queueMicrotask(() => { const id = takeAnchor(); const el = id ? document.getElementById(id) : null; if (el) el.scrollIntoView(); else scrollTo({ top: 0, behavior: "instant" }); }); return { path, node }; }); }); return () => { on = false; }; }, [path]);
  const Frame = Template ?? Fragment;
  return <Shell>{view && <Frame key={view.path}>{view.node}</Frame>}</Shell>;
}
history.scrollRestoration = "manual";
createRoot(document.getElementById("root") as HTMLElement).render(<StrictMode><App /></StrictMode>);
