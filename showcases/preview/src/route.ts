import { useSyncExternalStore } from "react";

/** "/projects/ridge-house/" becomes "#projects--ridge-house". Plain letters, digits and hyphens survive any host. */
export const toHash = (href: string) => { const path = href.split(/[?#]/)[0].replace(/^\/|\/$/g, ""); return `#${path ? path.replace(/\//g, "--") : "home"}`; };
export const fromHash = (hash: string) => { const name = hash.replace(/^#/, ""); return !name || name === "home" ? "/" : `/${name.replace(/--/g, "/")}/`; };

let known: (path: string) => boolean = () => true;
let now = "/"; let anchor = ""; const heard = new Set<() => void>();
const tell = () => heard.forEach((f) => f());

/** Call once with a test for existing pages, so in-page anchors such as #main are left to the browser. */
export function start(test: (path: string) => boolean) {
  known = test; const first = fromHash(location.hash); now = known(first) ? first : "/";
  addEventListener("hashchange", () => { const next = fromHash(location.hash); if (!known(next)) return; if (next !== now) { now = next; anchor = ""; tell(); } });
}
export function go(href: string) { const [path, id = ""] = href.split("#"); const next = path === "" ? now : path.endsWith("/") ? path : `${path}/`; anchor = id; if (next === now) { document.getElementById(id)?.scrollIntoView(); if (!id) scrollTo({ top: 0 }); return; } now = next; history.pushState(null, "", toHash(next)); tell(); }
export const takeAnchor = () => { const a = anchor; anchor = ""; return a; };
export const usePath = () => useSyncExternalStore((f) => { heard.add(f); return () => heard.delete(f); }, () => now, () => "/");
