"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useMenu } from "@showcases/shared/use-menu";
import { Wordmark } from "./logo";

const links = [["Vehicles", "/vehicles/"], ["Technology", "/technology/"], ["Performance", "/performance/"], ["Design", "/design/"], ["Story", "/story/"]] as const;

export function Header() {
  const { path, open, setOpen } = useMenu();
  const [solid, setSolid] = useState(false);
  useEffect(() => { let y = scrollY; const f = () => { setSolid(scrollY > 60 && scrollY < y ? true : scrollY > y ? false : scrollY > 60); y = scrollY; }; addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  const here = (h: string) => path.startsWith(h.replace(/\/$/, ""));
  return (
    <header className={`z-50 w-full transition-[transform,background-color] duration-500 ${solid ? "fixed top-0 bg-black/85 backdrop-blur-md" : "absolute top-10"}`}>
      <div className="wrap relative z-50 flex h-[76px] items-center justify-between gap-8">
        <Link href="/" aria-label="Vantor, home" className="grid min-h-11 place-items-center text-[1.05rem]"><Wordmark /></Link>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {links.map(([name, href]) => <Link key={href} href={href} aria-current={here(href) ? "page" : undefined} className="relative grid min-h-11 place-items-center text-[0.98rem] text-silver transition-colors after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-ice after:transition-transform after:duration-300 hover:text-white hover:after:scale-x-100 aria-[current=page]:text-white aria-[current=page]:after:scale-x-100">{name}</Link>)}
        </nav>
        <div className="flex items-center gap-3"><Link href="/contact/" className="btn btn-line hidden !min-h-11 !px-5 sm:inline-flex">Reserve now</Link><button type="button" className="btn btn-line !min-h-11 !px-5 lg:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>{open ? "Close" : "Menu"}</button></div>
      </div>
      <nav id="menu" aria-label="Main, mobile" hidden={!open} className="fixed inset-0 z-40 overflow-y-auto bg-black pt-36 pb-10 lg:hidden"><ul className="wrap">{[...links, ["Reserve now", "/contact/"] as const].map(([name, href], i) => <li key={href} className="rise border-b border-slate" style={{ animationDelay: `${i * 50}ms` }}><Link href={href} className="t-big block py-3.5 font-light tracking-[-0.04em] text-white [font-stretch:125%]">{name}</Link></li>)}</ul></nav>
    </header>
  );
}
