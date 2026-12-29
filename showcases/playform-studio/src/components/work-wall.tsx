"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { works } from "@/data/work";
import { ProjectArt } from "./art";

const kinds = ["Everything", "Identity", "Packaging", "Product", "Campaign", "App", "Toys", "Typeface"];
const spans = ["md:col-span-7", "md:col-span-5 md:mt-40", "md:col-span-5", "md:col-span-7 md:-mt-10", "md:col-span-6 md:mt-16", "md:col-span-6"];
const cuts = ["circle(50%)", "inset(0 18% round 999px)", "polygon(50% 0,100% 38%,82% 100%,18% 100%,0 38%)", "ellipse(50% 36%)", "polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)", "inset(18% 0 round 999px)"];

export function WorkWall() {
  const [kind, setKind] = useState("Everything");
  const list = works.filter((w) => kind === "Everything" || w.kind.toLowerCase().includes(kind.toLowerCase()));
  return (
    <>
      <div className="wrap flex flex-wrap gap-2" role="group" aria-label="Filter projects">{kinds.map((k, i) => <button key={k} type="button" aria-pressed={k === kind} onClick={() => setKind(k)} className="tag min-h-12 rounded-full border-[3px] border-plaster/25 px-5 font-bold aria-pressed:border-transparent" data-on={k === kind} style={{ "--tag": ["#b9ff2c", "#ff5cab", "#ffc81f", "#ff5a1f"][i % 4], "--r": `${i % 2 ? 3 : -3}deg` } as React.CSSProperties}>{k}</button>)}</div>
      <p className="sr-only" role="status">{list.length} projects shown</p>
      <ul className="wrap mt-12 grid gap-x-6 gap-y-12 pb-28 md:grid-cols-12 md:gap-y-20">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((w, i) => (
            <motion.li key={w.slug} layout initial={{ opacity: 0, scale: 0.7, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0.6, rotate: 12 }} transition={{ type: "spring", stiffness: 220, damping: 22 }} className={list.length === works.length ? spans[i] : "md:col-span-6"}>
              <Link href={`/work/${w.slug}/`} className="wall-item group block" style={{ "--cut": cuts[works.indexOf(w)] } as React.CSSProperties}>
                <span className="wall-art block aspect-[1.08] overflow-hidden" style={{ background: w.bg }}><ProjectArt work={w} sizes="(min-width: 768px) 56vw, 94vw" /></span>
                <span className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6"><span className="mid font-display">{w.name}</span><span className="text-lg font-bold opacity-75">{w.kind}, {w.year}</span></span>
                <span className="mt-1 block max-w-[38ch] text-xl leading-snug">{w.line}</span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
