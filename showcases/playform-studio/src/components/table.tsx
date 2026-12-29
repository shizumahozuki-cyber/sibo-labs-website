"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { works } from "@/data/work";
import { ProjectArt } from "./art";

type Spot = { x: number; y: number; r: number };
const thrown: Spot[] = works.map((w) => ({ x: w.spot.x, y: w.spot.y, r: w.spot.r }));
/** Straight rows. Posters keep their own size, because resizing one would make the drag library move it. */
const tidy: Spot[] = [[4.4, 2], [37, 2], [66.4, 2], [5.2, 51], [36.5, 51], [71.9, 51]].map(([x, y]) => ({ x, y, r: 0 }));

/** Projects as posters on a table. On wide screens they can be picked up, moved, tidied and thrown again. */
export function Table() {
  const area = useRef<HTMLDivElement>(null);
  const [spots, setSpots] = useState(thrown);
  const [neat, setNeat] = useState(false);
  const [turn, setTurn] = useState(0);
  const [top, setTop] = useState<number[]>(works.map((_, i) => i));
  const [wide, setWide] = useState(false);
  const moved = useRef(false);
  useEffect(() => { const q = matchMedia("(min-width: 768px)"); const f = () => setWide(q.matches); f(); q.addEventListener("change", f); return () => q.removeEventListener("change", f); }, []);
  const lift = (i: number) => setTop((t) => [...t.filter((k) => k !== i), i]);
  const toss = () => { setNeat(false); setTurn((n) => n + 1); setSpots(tidy.map((_, i, all) => { const s = all[(i * 5 + turn * 2 + 1) % 6]; return { x: Math.min(72, Math.max(1, s.x + (Math.random() * 12 - 6))), y: Math.min(52, Math.max(1, s.y + (Math.random() * 10 - 4))), r: Math.random() * 20 - 10 }; })); };
  return (
    <section className="overflow-hidden bg-plaster pt-20 pb-16 text-ink md:pt-28 md:pb-24" aria-labelledby="table-title">
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <h2 id="table-title" className="big max-w-[9ch]">Everything on the table</h2>
        <div className="grid justify-items-start gap-4 md:max-w-[27ch]">
          <p className="text-[1.25rem] leading-snug"><span className="hidden md:inline">Pick a poster up and move it. Click to open the project.</span><span className="md:hidden">Six projects. Tap one to open it.</span></p>
          <div className="hidden gap-2 md:flex"><button type="button" className="btn btn-ink" aria-pressed={neat} onClick={() => { setNeat(true); setTurn((n) => n + 1); setSpots(tidy); }}>Tidy up</button><button type="button" className="btn" onClick={toss}>Throw again</button></div>
        </div>
      </div>
      <div ref={area} className="wrap relative mt-10 grid grid-cols-2 gap-x-4 gap-y-7 md:mx-[2vw] md:mt-8 md:block md:h-[74vw] md:w-auto md:px-0">
        {works.map((w, i) => (
          <motion.div
            key={w.slug} drag={wide} dragConstraints={area} dragElastic={0.12} dragMomentum
            initial={false} whileDrag={{ scale: 1.05, rotate: 0 }} whileHover={wide ? { rotate: spots[i].r * 0.3, scale: 1.02 } : undefined}
            animate={{ left: `${spots[i].x}%`, top: `${spots[i].y}%`, rotate: wide ? spots[i].r : (i % 2 ? 2 : -2), x: turn % 2 ? 0.01 : 0, y: turn % 2 ? 0.01 : 0 }}
            transition={{ type: "spring", stiffness: 210, damping: 19 }}
            onPointerDown={() => { moved.current = false; lift(i); }} onDragStart={() => { moved.current = true; }}
            onClickCapture={(e) => { if (moved.current) { e.preventDefault(); e.stopPropagation(); moved.current = false; } }}
            className="touch-manipulation md:absolute md:cursor-grab md:active:cursor-grabbing" style={{ width: wide ? `${w.spot.w}vw` : undefined, zIndex: top.indexOf(i) + 1 }}
          >
            <Link href={`/work/${w.slug}/`} draggable={false} className="group block shadow-[0_18px_40px_-12px_rgb(20_10_30/.45)] focus-visible:outline-violet">
              <span className="block aspect-square overflow-hidden" style={{ background: w.bg }}><ProjectArt work={w} sizes="(min-width: 768px) 29vw, 46vw" className="transition-transform duration-500 group-hover:scale-[1.05]" /></span>
              <span className="flex items-baseline justify-between gap-3 px-3 py-2.5 md:px-4 md:py-3" style={{ background: w.pop, color: ["#6d2bff"].includes(w.pop) ? "#fff" : "#0c0a12" }}><span className="font-display text-[clamp(1.05rem,1.75vw,1.75rem)] leading-tight tracking-[-0.03em]">{w.name}</span><span className="hidden text-right text-base font-bold lg:block">{w.kind.split(",")[0]}</span></span>
            </Link>
          </motion.div>
        ))}
      </div>
      <div className="wrap mt-10"><Link href="/work/" className="btn btn-ink">See all the work</Link></div>
    </section>
  );
}
