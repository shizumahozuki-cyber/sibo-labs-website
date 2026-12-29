"use client";

import Link from "next/link";
import { useMenu } from "@showcases/shared/use-menu";
import { Mark } from "./mark";

const left = [{ href: "/resort/", label: "The resort" }, { href: "/accommodations/", label: "Villas" }, { href: "/experiences/", label: "Experiences" }];
const right = [{ href: "/dining/", label: "Dining" }, { href: "/gallery/", label: "Gallery" }, { href: "/contact/", label: "Contact" }];

export function Header() {
  const { path, open, setOpen } = useMenu();
  const link = (n: { href: string; label: string }) => (
    <Link key={n.href} href={n.href} aria-current={path.startsWith(n.href) ? "page" : undefined} className="relative py-2 text-[1.0625rem] after:absolute after:inset-x-0 after:bottom-0.5 after:h-px after:origin-center after:scale-x-0 after:bg-champagne after:transition-transform after:duration-700 hover:after:scale-x-100 aria-[current=page]:text-champagne aria-[current=page]:after:scale-x-100">
      {n.label}
    </Link>
  );
  return (
    <header className={`${path === "/" ? "absolute" : "relative"} inset-x-0 z-50 text-ivory`}>
      <div className="wrap grid h-24 grid-cols-[1fr_auto] items-center lg:h-32 lg:grid-cols-[1fr_auto_1fr]">
        <nav aria-label="Main, left" className="hidden gap-8 lg:flex xl:gap-10">{left.map(link)}</nav>
        <Link href="/" aria-label="Maison Soléne, home" className="relative z-50 flex items-center gap-3.5 text-champagne lg:flex-col lg:gap-1.5">
          <Mark className="size-10 lg:size-11" />
          <span className="font-display text-[1.45rem] leading-none tracking-[0.02em] whitespace-nowrap lg:text-[1.6rem]">Maison Soléne</span>
        </Link>
        <div className="flex items-center justify-end gap-8 xl:gap-10">
          <nav aria-label="Main, right" className="hidden gap-8 lg:flex xl:gap-10">{right.map(link)}</nav>
          <Link href="/reservations/" className="btn hidden min-h-12! px-7! sm:inline-flex">Reserve</Link>
          <button type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)} className="relative z-50 -mr-3 grid size-12 place-items-center lg:hidden">
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <svg viewBox="0 0 28 28" className="size-7" stroke="currentColor" strokeWidth="1.1" aria-hidden="true">{open ? <path d="M6 6l16 16M22 6L6 22" /> : <path d="M3 10h22M9 18h16" />}</svg>
          </button>
        </div>
      </div>
      {open && (
        <div id="menu" className="appear fixed inset-0 z-40 flex flex-col justify-center overflow-y-auto bg-night lg:hidden">
          <nav aria-label="Mobile" className="wrap grid gap-1 pt-20">
            {[...left, ...right].map((n) => <Link key={n.href} href={n.href} className="font-display text-[2.6rem] leading-[1.25] text-champagne">{n.label}</Link>)}
            <Link href="/reservations/" className="btn mt-7 justify-self-start">Reserve your stay</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
