"use client";

import Link from "next/link";
import { useRef } from "react";
import { Photo } from "@showcases/shared/photo";
import { photos } from "@/data/photos";
import { villas } from "@/data/resort";

export function VillaRail() {
  const rail = useRef<HTMLUListElement>(null);
  const go = (d: number) => {
    const el = rail.current;
    if (!el) return;
    el.scrollBy({ left: d * (el.firstElementChild as HTMLElement).offsetWidth, behavior: "smooth" });
  };
  return (
    <div className="mt-14 md:mt-20">
      <ul ref={rail} tabIndex={0} aria-label="Villas and suites" onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } }}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-[clamp(22px,5vw,84px)] pb-6 [scrollbar-width:none] md:gap-8 [&::-webkit-scrollbar]:hidden" style={{ scrollPaddingInline: "clamp(22px, 5vw, 84px)" }}>
        {villas.map((v) => (
          <li key={v.slug} className="w-[82vw] min-w-0 shrink-0 snap-start md:w-[58vw] xl:w-[46vw]">
            <Link href={`/accommodations/${v.slug}/`} className="group block">
              <div className="overflow-hidden"><Photo photo={photos[v.cover]} alt={v.alt} sizes="(min-width: 1280px) 46vw, 82vw" className="aspect-[3/2] w-full object-cover transition-transform duration-[1800ms] ease-[var(--ease-slow)] group-hover:scale-[1.04]" /></div>
              <div className="mt-6 flex items-baseline justify-between gap-6"><h3 className="d-lg text-champagne">{v.name}</h3><p className="shrink-0 text-shade">from ${v.rate.toLocaleString("en-US")}</p></div>
              <p className="mt-2 text-shade">{v.line} Sleeps {v.sleeps}, {v.size}.</p>
            </Link>
          </li>
        ))}
      </ul>
      <div className="wrap mt-4 flex items-center justify-between gap-6">
        <Link href="/accommodations/" className="gold-link py-2">Compare all four</Link>
        <div className="flex gap-3">
          {[[-1, "Previous villa", "M15 5l-7 7 7 7"], [1, "Next villa", "M9 5l7 7-7 7"]].map(([d, l, p]) => (
            <button key={l} type="button" aria-label={l as string} onClick={() => go(d as number)} className="grid size-13 place-items-center rounded-full border border-gold/50 text-champagne transition-colors hover:bg-champagne hover:text-night"><svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d={p as string} /></svg></button>
          ))}
        </div>
      </div>
    </div>
  );
}
