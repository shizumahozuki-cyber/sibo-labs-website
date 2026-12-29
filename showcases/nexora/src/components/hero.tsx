"use client";

import Link from "next/link";
import { useState } from "react";
import { floors } from "@/data/content";
import { Core } from "./core";

export function Hero() {
  const [open, setOpen] = useState(false);
  return (
    <section className="relative overflow-hidden" aria-label="Introduction">
      <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_74%_42%,#10206099,transparent),radial-gradient(40%_50%_at_90%_90%,#3a168055,transparent)]" />
      <div className="relative md:flex md:min-h-[min(900px,calc(100svh-41px))] md:flex-col">
        <div className="wrap pointer-events-none relative z-10 pt-32 md:flex md:flex-1 md:flex-col md:justify-center md:pt-[clamp(76px,13svh,104px)] md:pb-[clamp(20px,5svh,48px)]">
          <h1 className="h-hero max-w-[9.5em]">Powering<br />the next era<br />with AI.</h1>
          <p className="lead mt-[clamp(16px,3.4svh,28px)] max-w-[32ch]">Intelligent systems that take on real work, show their reasons and stop when a person should decide.</p>
          <div className="pointer-events-auto mt-[clamp(20px,4.4svh,36px)] flex flex-wrap gap-3">
            <Link href="/solutions/" className="btn">Explore solutions</Link>
            <button type="button" aria-pressed={open} onClick={() => setOpen(!open)} className="btn btn-line">{open ? "Close the core" : "Open the core"}</button>
          </div>
        </div>
        <Core state={{ open: open ? 1 : 0, stack: 0, floor: null }} className="h-[430px] w-full [mask-image:linear-gradient(180deg,#000_72%,transparent)] md:[mask-image:linear-gradient(90deg,transparent,#000_26%),linear-gradient(180deg,#000_66%,transparent_97%)] [mask-composite:intersect] md:absolute! md:inset-y-0 md:right-[-6%] md:h-auto md:w-[68%]" distance={19.5} />
        <ul key={String(open)} className={`enter wrap relative z-10 grid gap-x-10 gap-y-5 pb-10 md:pb-[clamp(20px,4.6svh,40px)] ${open ? "sm:grid-cols-5 sm:gap-x-6" : "sm:grid-cols-3"}`}>
          {open ? [...floors].reverse().map((f) => <li key={f.id} className="border-t border-cyan pt-4"><span className="font-display text-[1.2rem] font-semibold">{f.name}</span><span className="block leading-snug text-fog">{f.short}</span></li>) : null}
          {open ? null : [["AI solutions", "Agents for one clear job at a time", "/solutions/"], ["Automation", "Whole processes, not single clicks", "/products/"], ["Innovation", "Research that ends up in use", "/technology/"]].map(([t, d, h]) => (
            <li key={t}><Link href={h} className="group block border-t border-[#2c3f7f] pt-4 transition-colors hover:border-cyan"><span className="flex items-center justify-between font-display text-[1.2rem] font-semibold">{t}<svg viewBox="0 0 20 20" className="size-4 text-cyan transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5" /></svg></span><span className="text-fog">{d}</span></Link></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
