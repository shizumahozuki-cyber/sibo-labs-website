"use client";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Steps light up one after another once the diagram is on screen; hovering or tapping a step holds it. */
export function FlowDiagram({ steps }: { steps: { label: string; detail: string; who?: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [at, setAt] = useState(0);
  const [auto, setAuto] = useState(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setAuto(true); io.disconnect(); } }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current); return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto || at >= steps.length - 1) return;
    const t = setTimeout(() => setAt((v) => v + 1), 1300); return () => clearTimeout(t);
  }, [auto, at, steps.length]);
  const hold = (i: number) => { setAuto(false); setAt(i); };
  return (
    <ol ref={ref} className={cn("grid gap-0 md:gap-4", steps.length > 4 ? "md:grid-cols-3" : "md:grid-cols-4")}>
      {steps.map((s, i) => { const on = i <= at; return (
        <li key={s.label} className="relative flex gap-5 pb-7 last:pb-0 md:block md:pb-6">
          <span aria-hidden className="absolute top-10 bottom-0 left-[1.19rem] w-0.5 bg-white/15 md:hidden" />
          <button type="button" onClick={() => hold(i)} onPointerEnter={(e) => e.pointerType === "mouse" && hold(i)} aria-label={`Step ${i + 1}: ${s.label}`} aria-pressed={i === at} className="relative z-10 flex w-10 shrink-0 items-center md:w-full">
            <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 font-extrabold tabular-nums transition-[background-color,border-color,color] duration-300", on ? "border-growth bg-growth text-navy" : "border-white/30 bg-navy text-white")}>{i + 1}</span>
            <span aria-hidden className="ml-3 hidden h-0.5 flex-1 overflow-hidden rounded bg-white/15 md:block"><span className={cn("block h-full origin-left bg-growth transition-transform duration-1000 ease-out", at > i || (i === steps.length - 1 && at === i) ? "scale-x-100" : "scale-x-0")} /></span>
          </button>
          <div className={cn("transition-opacity duration-300 md:mt-5 md:pr-4", on ? "opacity-100" : "opacity-70")}>
            {s.who && <p className="text-sm font-semibold text-electric">{s.who}</p>}
            <h3 className="text-lg font-bold">{s.label}</h3>
            {s.detail && <p className="mt-1.5 text-[0.9375rem] text-haze">{s.detail}</p>}
          </div>
        </li>); })}
    </ol>
  );
}
