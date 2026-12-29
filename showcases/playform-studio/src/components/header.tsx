"use client";

import Link from "next/link";
import { useMenu } from "@showcases/shared/use-menu";
import { Wordmark } from "./logo";

const links = [["Work", "/work/", "#b9ff2c", -4], ["Services", "/services/", "#ff5cab", 3], ["Studio", "/studio/", "#ffc81f", -2]] as const;

export function Header() {
  const { path, open, setOpen } = useMenu();
  const here = (href: string) => path.startsWith(href.replace(/\/$/, ""));
  return (
    <header className="absolute inset-x-0 top-10 z-50">
      <div className="wrap relative z-50 flex items-center justify-between py-5">
        <Link href="/" aria-label="Playform Studio, home" className="rounded-xl bg-ink p-2 pr-3.5 text-plaster"><Wordmark /></Link>
        <nav aria-label="Main" className="hidden items-center gap-1 rounded-full bg-ink p-1.5 md:flex">
          {links.map(([name, href, bg, r]) => <Link key={href} href={href} aria-current={here(href) ? "page" : undefined} className="tag grid min-h-12 place-items-center rounded-full px-5 font-bold" style={{ "--tag": bg, "--r": `${r}deg` } as React.CSSProperties}>{name}</Link>)}
          <Link href="/contact/" className="btn btn-pink ml-2">Let&apos;s talk</Link>
        </nav>
        <button type="button" className="btn btn-white md:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>{open ? "Close" : "Menu"}</button>
      </div>
      <nav id="menu" aria-label="Main, mobile" hidden={!open} className="fixed inset-0 z-40 grid grid-rows-[auto_repeat(4,1fr)] bg-ink pt-32 md:hidden">
        <span />
        {[...links, ["Let's talk", "/contact/", "#6d2bff", 0] as const].map(([name, href, bg], i) => <Link key={href} href={href} className="slap mid grid items-center px-6 font-display" style={{ background: bg, color: bg === "#6d2bff" ? "#fff" : "#0c0a12", animation: `menu-in .4s ${i * 60}ms cubic-bezier(.2,.8,.2,1) both` }}>{name}</Link>)}
      </nav>
    </header>
  );
}
