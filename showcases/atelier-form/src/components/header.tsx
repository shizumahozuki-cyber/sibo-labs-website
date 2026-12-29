"use client";

import Link from "next/link";
import { useMenu } from "@showcases/shared/use-menu";
import { Mark } from "./mark";

const nav = [
  { href: "/projects/", label: "Projects" },
  { href: "/studio/", label: "Studio" },
  { href: "/services/", label: "Services" },
  { href: "/contact/", label: "Contact" },
];

export function Header() {
  const { path, open, setOpen } = useMenu();
  const over = path === "/";
  return (
    <header className={`${over ? "absolute" : "relative"} inset-x-0 z-50`}>
      <div className="wrap flex h-[88px] items-center justify-between gap-6">
        <Link href="/" className="relative z-50 flex items-center gap-3 font-medium tracking-[0.02em]" aria-label="Atelier Form, home">
          <Mark className="size-7" />
          <span className="text-[1.0625rem]">Atelier Form</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path.startsWith(n.href) ? "page" : undefined} className="py-2 text-[0.9875rem] underline-offset-8 decoration-1 hover:underline aria-[current=page]:underline">
              {n.label}
            </Link>
          ))}
          <Link href="/contact/" className="btn ml-2 min-h-11!">Let&rsquo;s talk</Link>
        </nav>
        <button type="button" className="relative z-50 -mr-2 grid size-12 place-items-center md:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg viewBox="0 0 24 24" className="size-6" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <path d={open ? "M5 5l14 14" : "M2 8.5h20"} />
            <path d={open ? "M19 5L5 19" : "M2 15.5h20"} />
          </svg>
        </button>
      </div>
      {open && (
        <div id="menu" className="settle fixed inset-0 z-40 flex flex-col justify-end bg-bone pb-14 md:hidden">
          <nav aria-label="Mobile" className="wrap grid gap-1">
            {nav.map((n) => <Link key={n.href} href={n.href} className="font-serif text-[3rem] leading-[1.18] font-light tracking-[-0.02em]">{n.label}</Link>)}
          </nav>
          <p className="wrap t-note mt-10">studio@atelierform.example<br />14 Quarry Lane, Port Alda</p>
        </div>
      )}
    </header>
  );
}
