"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useMenu } from "@showcases/shared/use-menu";
import { Logo } from "./logo";

const nav = [["Solutions", "/solutions/"], ["Technology", "/technology/"], ["Products", "/products/"], ["About", "/about/"]];

export function Header() {
  const { path, open, setOpen } = useMenu();
  const [stuck, setStuck] = useState(false);
  useEffect(() => { const f = () => setStuck(scrollY > 60); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  return (
    <header className="sticky top-0 z-50 h-0">
      <div className="wrap pt-3 sm:pt-4">
        <div className={`flex h-[68px] items-center justify-between gap-6 rounded-2xl border pr-2.5 pl-5 transition-colors duration-500 ${stuck || open ? "border-[#7896ff33] bg-[#070c1ee0] backdrop-blur-xl" : "border-transparent"}`}>
          <Link href="/" aria-label="Nexora, home"><Logo /></Link>
          <nav aria-label="Main" className="hidden gap-9 md:flex">{nav.map(([l, h]) => <Link key={h} href={h} aria-current={path.startsWith(h) ? "page" : undefined} className="py-3 text-fog transition-colors hover:text-ice aria-[current=page]:text-cyan">{l}</Link>)}</nav>
          <div className="flex items-center gap-1"><Link href="/contact/" className="btn hidden min-h-12! sm:inline-flex">Get started</Link>
            <button type="button" className="grid size-12 place-items-center md:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}><span className="sr-only">{open ? "Close menu" : "Open menu"}</span><svg viewBox="0 0 24 24" className="size-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h10" />}</svg></button></div>
        </div>
        {open && <nav id="menu" aria-label="Mobile" className="enter glass mt-2 rounded-2xl p-3 md:hidden"><ul>{[...nav, ["Contact", "/contact/"]].map(([l, h]) => <li key={h}><Link href={h} className="flex min-h-14 items-center rounded-xl px-4 font-display text-[1.5rem] font-semibold tracking-[-0.02em]">{l}</Link></li>)}</ul></nav>}
      </div>
    </header>
  );
}
