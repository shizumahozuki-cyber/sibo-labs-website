"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { industries, otherIndustry } from "@/data/industries";
import { BrandObject } from "@/components/ui/brand-object";

const cards = [...industries.map((i) => ({ slug: i.slug, name: i.name, line: i.line, object: i.object, href: `/industries/${i.slug}` })), otherIndustry];

export function IndustryRail() {
  const rail = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  useEffect(() => {
    const el = rail.current; if (!el) return;
    const read = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    read(); el.addEventListener("scroll", read, { passive: true }); window.addEventListener("resize", read);
    return () => { el.removeEventListener("scroll", read); window.removeEventListener("resize", read); };
  }, []);
  const move = (d: number) => rail.current?.scrollBy({ left: d * 340, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  const btn = "grid h-13 w-13 place-items-center rounded-full border border-ink/20 transition-[border-color,transform,opacity] duration-200 hover:border-ink active:scale-95 disabled:opacity-35 disabled:hover:border-ink/20";
  return (
    <>
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 data-reveal className="display-2 max-w-[14ch]">Built around real business challenges.</h2>
          <p data-reveal className="lede mt-5 max-w-[50ch] text-body">A clinic and a property agency lose time in different places. We start with yours.</p>
        </div>
        <div className="flex gap-3">
          <button type="button" className={btn} onClick={() => move(-1)} disabled={edge.start} aria-label="Previous industries"><ArrowLeft aria-hidden /></button>
          <button type="button" className={btn} onClick={() => move(1)} disabled={edge.end} aria-label="More industries"><ArrowRight aria-hidden /></button>
        </div>
      </div>
      <ul ref={rail} className="no-scrollbar mt-12 flex snap-x snap-proximity gap-4 overflow-x-auto scroll-px-5 px-5 pb-10 md:gap-5 md:scroll-px-[max(2.5rem,calc((100vw-75rem)/2))] md:px-[max(2.5rem,calc((100vw-75rem)/2))]">
        {cards.map((c, i) => (
          <li key={c.slug} data-reveal style={{ "--delay": `${Math.min(i, 3) * 70}ms` } as React.CSSProperties} className="group w-[17rem] shrink-0 snap-start md:w-[20rem]">
            <Link href={c.href} data-theme-card className="night relative flex h-[26rem] flex-col justify-end overflow-hidden rounded-card p-6 text-white shadow-[var(--shadow-card)] md:h-[28rem] md:p-7">
              <span aria-hidden className="absolute inset-x-8 bottom-32 h-24 rounded-full bg-electric/25 blur-3xl transition-opacity duration-500 group-hover:opacity-100 md:opacity-50" />
              <BrandObject name={c.object} morph={c.slug !== "other"} size={300} className="absolute top-3 left-1/2 h-60 w-60 -translate-x-1/2 object-contain transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-105 md:h-68 md:w-68" />
              <h3 className="relative text-[1.375rem] font-bold">{c.name}</h3>
              <p className="relative mt-2 text-[0.9375rem] text-haze">{c.line}</p>
              <span className="relative mt-4 flex items-center gap-2 font-bold text-growth">{c.slug === "other" ? "Tell us about yours" : "See how"}<ArrowRight className="arrow transition-transform duration-200 ease-out" size={18} aria-hidden /></span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
