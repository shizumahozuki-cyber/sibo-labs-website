"use client";

import { useRef, useState } from "react";
import { Photo } from "@showcases/shared/photo";
import { photos, type PhotoName } from "@/data/photos";
import { Arrow, full, href } from "./parts";

/** Two questions instead of a style quiz: how loud, and should people read it or step into it? */
export function Finder() {
  const [p, setP] = useState({ x: 0.42, y: 0.62 }); const pad = useRef<HTMLDivElement>(null); const held = useRef(false);
  const ranked = [...full].map((c) => ({ c, d: Math.hypot(c.x - p.x, c.y - p.y) })).sort((a, b) => a.d - b.d); const near = ranked[0].c, second = ranked[1].c;
  const move = (e: React.PointerEvent) => { if (!held.current || !pad.current) return; const b = pad.current.getBoundingClientRect(); setP({ x: Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)), y: Math.min(1, Math.max(0, 1 - (e.clientY - b.top) / b.height)) }); };
  return (
    <section id="finder" aria-labelledby="finder-title" className="transition-colors duration-700" style={{ background: near.ground, color: near.ink }}>
      <div className="wrap grid items-center gap-x-[clamp(28px,5vw,96px)] gap-y-12 py-[clamp(80px,10vw,160px)] lg:grid-cols-[1.05fr_1fr]">
        <div>
          <h2 id="finder-title" className="max-w-[14ch] text-[clamp(2.2rem,4.4vw,4.4rem)]">Find your direction</h2><p className="mt-4 max-w-[44ch] text-lg opacity-85">How loud should your site be, and should it explain or immerse? Drag the leaf.</p>
          <div ref={pad} onPointerDown={(e) => { held.current = true; e.currentTarget.setPointerCapture(e.pointerId); move(e); }} onPointerMove={move} onPointerUp={() => { held.current = false; }} onPointerCancel={() => { held.current = false; }} className="relative mt-9 aspect-[1.35/1] touch-none cursor-crosshair rounded-[34px_8px] border-2 border-current">
            <span className="absolute inset-x-0 top-1/2 h-px bg-current opacity-25" /><span className="absolute inset-y-0 left-1/2 w-px bg-current opacity-25" />
            {[["Immerses", "top-3 left-1/2 -translate-x-1/2"], ["Explains", "bottom-3 left-1/2 -translate-x-1/2"], ["Quiet", "top-1/2 left-4 -translate-y-1/2"], ["Loud", "top-1/2 right-4 -translate-y-1/2"]].map(([t, c]) => <span key={t} className={`absolute ${c} px-1.5 text-base font-semibold transition-colors duration-700`} style={{ background: near.ground }}>{t}</span>)}
            {full.map((c) => <span key={c.slug} className="absolute size-3.5 -translate-1/2 rounded-full transition-[scale] duration-300" style={{ left: `${c.x * 100}%`, top: `${(1 - c.y) * 100}%`, background: near.slug === c.slug ? near.accent : "currentColor", opacity: near.slug === c.slug ? 1 : 0.4, scale: near.slug === c.slug ? "1.5" : "1" }}><span className="sr-only">{c.name}</span></span>)}
            <span className="pointer-events-none absolute grid size-12 -translate-1/2 place-items-center rounded-[26px_6px] border-[3px] border-[#081321] bg-growth shadow-lg" style={{ left: `${p.x * 100}%`, top: `${(1 - p.y) * 100}%` }}><span className="size-2 rounded-full bg-[#081321]" /></span>
          </div>
          <div className="mt-6 grid gap-x-8 sm:grid-cols-2"><label className="block font-semibold">Quiet to loud<input type="range" min="0" max="100" value={Math.round(p.x * 100)} onChange={(e) => setP({ ...p, x: +e.target.value / 100 })} className="axis" /></label><label className="block font-semibold">Explains to immerses<input type="range" min="0" max="100" value={Math.round(p.y * 100)} onChange={(e) => setP({ ...p, y: +e.target.value / 100 })} className="axis" /></label></div>
        </div>
        <div aria-live="polite">
          <div key={near.slug} className="rise">
            <div className="overflow-hidden rounded-[8px_34px] border border-current/20"><Photo photo={photos[`${near.slug}-desk` as PhotoName]} alt={`${near.name} home page`} sizes="(min-width: 1024px) 44vw, 94vw" className="w-full" /></div>
            <h3 className="mt-7 text-[clamp(2.2rem,4vw,4rem)]" style={{ fontFamily: near.font, fontWeight: near.slug === "playform-studio" || near.slug === "maison-solene" || near.slug === "atelier-form" ? 400 : near.slug === "vantor-automotive" ? 300 : 600, fontStretch: near.slug === "vantor-automotive" ? "125%" : undefined }}>{near.name}</h3>
            <dl className="mt-5 grid gap-3 text-lg"><div className="grid gap-x-6 sm:grid-cols-[9rem_1fr]"><dt className="opacity-75">Try this</dt><dd className="font-semibold">{near.signature}</dd></div><div className="grid gap-x-6 sm:grid-cols-[9rem_1fr]"><dt className="opacity-75">Suits</dt><dd className="font-semibold">{near.good}</dd></div><div className="grid items-center gap-x-6 sm:grid-cols-[9rem_1fr]"><dt className="opacity-75">Colours</dt><dd className="flex gap-1.5">{near.colors.map((k) => <span key={k} className="size-8 rounded-[12px_3px] border border-current/25" style={{ background: k }} />)}</dd></div></dl>
            <p className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3"><a href={href(near.slug)} className="open rounded-[26px_6px] px-7 font-bold" style={{ background: near.ink, color: near.ground }}>Open {near.name}<Arrow /></a><span>Close by: <a className="font-semibold underline underline-offset-4" href={href(second.slug)}>{second.name}</a></span></p>
          </div>
        </div>
      </div>
    </section>
  );
}
