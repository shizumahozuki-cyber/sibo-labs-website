"use client";

import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { useMenu } from "@showcases/shared/use-menu";
import { clinic } from "@/data/clinic";
import { Logo } from "./logo";

const nav = [["Services", "/services/"], ["About", "/about/"], ["Our dentists", "/dentists/"], ["Patient information", "/patients/"], ["FAQs", "/faqs/"], ["Contact", "/contact/"]];

export function Header() {
  const { path, open, setOpen } = useMenu(false);
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="wrap flex h-[84px] items-center justify-between gap-6">
        <Link href="/"><Logo /><span className="sr-only">, home</span></Link>
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {nav.map(([l, h]) => <Link key={h} href={h} aria-current={path.startsWith(h) ? "page" : undefined} className="py-3 font-medium hover:text-blue-deep aria-[current=page]:text-blue-deep aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8">{l}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/appointment/" className="btn hidden min-h-12! sm:inline-flex">Book appointment</Link>
          <button type="button" className="grid size-12 place-items-center lg:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>{open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu" aria-label="Mobile" className="rise-in max-h-[calc(100svh-84px)] overflow-y-auto border-t border-line bg-white lg:hidden">
          <ul className="wrap py-3">{nav.map(([l, h]) => <li key={h} className="border-b border-line last:border-0"><Link href={h} className="flex min-h-14 items-center text-[1.2rem] font-medium">{l}</Link></li>)}</ul>
          <div className="wrap grid gap-3 pb-6"><Link href="/appointment/" className="btn">Book appointment</Link><p className="flex items-center justify-center gap-2 py-2 font-medium"><Phone className="size-5 text-blue" aria-hidden="true" />{clinic.phone}</p></div>
        </nav>
      )}
    </header>
  );
}
