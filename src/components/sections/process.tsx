"use client";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { processStages } from "@/data/company";
import { cn } from "@/lib/utils";

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.55", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(processStages.length - 1, Math.floor(v * processStages.length + 0.02))));

  return (
    <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <h2 data-reveal className="display-2">From business challenges to intelligent solutions.</h2>
        <p data-reveal className="lede mt-6 max-w-[46ch] text-body">Six stages, one team from start to finish. At every stage you know what you are getting before we move on.</p>
        <div className="mt-10 hidden rounded-card bg-navy p-8 text-white lg:block" data-theme-card>
          <p className="text-[0.9375rem] text-haze">What you have after “{processStages[active].name}”</p>
          <div className="relative mt-2 h-20">
            {processStages.map((s, i) => <p key={s.name} aria-hidden={i !== active} className={cn("display-3 absolute inset-0 font-bold transition-[opacity,transform,filter] duration-300 ease-out", i === active ? "" : i < active ? "-translate-y-3 opacity-0 blur-[3px]" : "translate-y-3 opacity-0 blur-[3px]")}>{s.output}</p>)}
          </div>
          <div aria-hidden className="mt-5 flex gap-1.5">{processStages.map((s, i) => <span key={s.name} className={cn("h-1.5 flex-1 rounded-full transition-colors duration-300", i <= active ? "bg-growth" : "bg-white/15")} />)}</div>
        </div>
      </div>
      <ol ref={ref} className="relative">
        <span aria-hidden className="absolute top-6 bottom-24 left-6 w-0.5 bg-ink/12"><motion.span className="block h-full w-full origin-top bg-linear-to-b from-blue to-growth" style={{ scaleY }} /></span>
        {processStages.map((s, i) => {
          const on = i <= active;
          return (
            <li key={s.name} aria-current={i === active ? "step" : undefined} className="relative pb-14 pl-20 last:pb-0 md:pb-16">
              <span className={cn("absolute top-0 left-0 grid h-12 w-12 place-items-center rounded-full border-2 font-extrabold tabular-nums transition-[background-color,border-color,color,transform] duration-300 ease-out", on ? "border-navy bg-navy text-growth" : "border-[#c5d0de] bg-white text-body", i === active && "scale-110")}>{i + 1}</span>
              <h3 className="pt-2 text-[1.75rem] font-extrabold">{s.name}</h3>
              <p className="mt-2 text-lg font-semibold text-ink">{s.text}</p>
              <p className="mt-2 max-w-[48ch] text-body">{s.detail}</p>
              <p className="mt-3 font-bold text-leaf lg:hidden">You get: {s.output.charAt(0).toLowerCase() + s.output.slice(1)}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
