import type { ReactNode } from "react";
import { indexHref } from "@showcases/shared/sites";
import { Arrow, full, href, Logo } from "./parts";

/** Address of the main Sibo Labs site. The portable preview has none, so its return links are left out. */
export const main = process.env.NEXT_PUBLIC_MAIN_SITE ?? (process.env.NEXT_PUBLIC_PORTABLE ? undefined : "/");
export const contact = main === undefined ? undefined : `${main.replace(/\/$/, "")}/contact`;

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[99] focus:rounded-lg focus:bg-growth focus:px-4 focus:py-2 focus:text-navy">Skip to content</a>
      <header className="wrap flex min-h-[84px] flex-wrap items-center justify-between gap-x-8 py-3">
        <a href={main ?? indexHref()} aria-label={main === undefined ? "Sibo Labs showcases, top of page" : "Sibo Labs, main website"} className="grid min-h-12 place-items-center"><Logo /></a>
        <nav aria-label="This page" className="flex items-center gap-x-7 max-md:hidden"><a href={`${indexHref()}#six`} className="grid min-h-11 place-items-center text-haze transition-colors hover:text-white">The six sites</a><a href={`${indexHref()}#finder`} className="grid min-h-11 place-items-center text-haze transition-colors hover:text-white">Find your direction</a></nav>
        {main !== undefined && <a href={main} className="back"><Arrow back />Back to Sibo Labs</a>}
      </header>
      <main id="main">{children}</main>
      <footer className="border-t border-white/12"><div className="wrap grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr]"><div><Logo /><p className="mt-5 max-w-[40ch] text-haze">The six brands, their people, prices and figures are fictional. They were made by Sibo Labs to show different ways of working.</p></div><nav aria-label="Showcases"><h2 className="text-base tracking-normal">Showcases</h2><ul className="mt-3">{full.map((c) => <li key={c.slug}><a className="flex min-h-10 items-center text-haze transition-colors hover:text-white" href={href(c.slug)}>{c.name}</a></li>)}</ul></nav>{main !== undefined && <nav aria-label="Sibo Labs"><h2 className="text-base tracking-normal">Sibo Labs</h2><ul className="mt-3"><li><a className="flex min-h-10 items-center text-haze transition-colors hover:text-white" href={main}>Main website</a></li><li><a className="flex min-h-10 items-center text-haze transition-colors hover:text-white" href={contact}>Contact</a></li></ul></nav>}</div></footer>
    </>
  );
}
