"use client";

import { useState } from "react";
import { services } from "@/data/work";

/** Services as sheets of coloured paper. The open one has room to talk. */
export function Bands({ level = 3 }: { level?: 2 | 3 }) {
  const [on, setOn] = useState(0);
  const H = `h${level}` as "h2" | "h3";
  return (
    <ul className="relative">
      {services.map((s, i) => {
        const open = on === i;
        return (
          <li key={s.name} style={{ background: s.bg, color: s.fg, zIndex: i }} className="relative -mt-9 rounded-t-[36px] pb-9 first:mt-0 md:-mt-14 md:rounded-t-[56px] md:pb-14">
            <H className="font-sans tracking-normal">
              <button type="button" aria-expanded={open} aria-controls={`band-${i}`} onClick={() => setOn(open ? -1 : i)} className="wrap group flex min-h-24 items-center justify-between gap-6 pt-5 text-left focus-visible:outline-ink md:pt-7">
                <span className="font-display text-[clamp(2.7rem,9vw,9.5rem)] leading-[0.95] tracking-[-0.045em] transition-transform duration-500 [transition-timing-function:var(--ease-pop)] group-hover:translate-x-[0.18em]">{s.name}</span>
                <Shape kind={i} open={open} color={s.fg} hole={s.bg} />
              </button>
            </H>
            <div id={`band-${i}`} className="grid transition-[grid-template-rows,visibility] duration-500 ease-out" style={{ gridTemplateRows: open ? "1fr" : "0fr", visibility: open ? "visible" : "hidden" }}>
              <div className="overflow-hidden"><div className="wrap grid gap-6 pt-3 pb-8 md:grid-cols-[1.2fr_1fr]"><p className="max-w-[30ch] text-[clamp(1.4rem,2.2vw,2.2rem)] leading-tight font-bold">{s.text}</p><ul className="flex flex-wrap content-start gap-2.5 md:justify-end">{s.items.map((t, k) => <li key={t} className="rounded-full border-[3px] border-current px-5 py-2 text-lg font-bold" style={{ transform: `rotate(${[-2, 1.5, -1][k % 3]}deg)` }}>{t}</li>)}</ul></div></div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function Shape({ kind, open, color, hole }: { kind: number; open: boolean; color: string; hole: string }) {
  return (
    <svg viewBox="-60 -60 120 120" className="w-[clamp(56px,9.5vw,150px)] shrink-0 transition-transform duration-700 [transition-timing-function:var(--ease-pop)]" style={{ transform: open ? "rotate(0deg) scale(1.1)" : "rotate(-90deg) scale(.72)" }} aria-hidden="true">
      {kind === 0 && <g fill={color}><path d="M-52-40H52V22H-6L-30 48V22H-52Z" /><g fill={hole}><circle cx="-24" cy="-9" r="7" /><circle cy="-9" r="7" /><circle cx="24" cy="-9" r="7" /></g></g>}
      {kind === 1 && <g><circle r="54" fill={color} /><g fill={hole}><circle cx="-19" cy="-12" r="8" /><circle cx="19" cy="-12" r="8" /></g><path d="M-26 14q26 28 52 0" fill="none" stroke={hole} strokeWidth="9" strokeLinecap="round" /></g>}
      {kind === 2 && <g fill={color}><path d="M0-56 50-28V28L0 56-50 28V-28Z" /><path d="M-50-28 0 0 50-28M0 0V56" stroke={hole} strokeWidth="7" fill="none" /></g>}
      {kind === 3 && <g fill={color}><path d="M-54-18H-24L16-50V50L-24 18H-54Z" /><path d="M32-24q16 24 0 48M46-40q28 40 0 80" fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" /></g>}
      {kind === 4 && <g><rect x="-56" y="-42" width="112" height="84" rx="12" fill={color} /><path d="M-14-18 22 2-14 22Z" fill="#ff5cab" /></g>}
    </svg>
  );
}
