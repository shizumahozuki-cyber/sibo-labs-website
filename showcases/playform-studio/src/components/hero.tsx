"use client";

import Link from "next/link";
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Photo } from "@showcases/shared/photo";
import { cuts } from "@/data/cuts";
import { photos } from "@/data/photos";
import { Blob } from "./blob";

const Scene = lazy(() => import("./bust-scene"));
const can3d = () => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; } };

export function Hero() {
  const [cut, setCut] = useState(0);
  const [mode, setMode] = useState<"wait" | "on" | "off">("wait");
  const [ready, setReady] = useState(false);
  const [seen, setSeen] = useState(true);
  const box = useRef<HTMLDivElement>(null);
  const turn = useRef({ x: 0, v: 0, held: false });
  const tilt = useRef({ x: 0, y: 0 });
  const last = useRef({ x: 0, t: 0 });
  const done = useCallback(() => setReady(true), []);
  useEffect(() => {
    const id = requestAnimationFrame(() => setMode(can3d() ? "on" : "off"));
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting)); if (box.current) io.observe(box.current);
    const move = (e: PointerEvent) => { if (e.pointerType === "mouse") tilt.current = { x: (e.clientX / innerWidth) * 2 - 1, y: (e.clientY / innerHeight) * 2 - 1 }; };
    addEventListener("pointermove", move, { passive: true });
    return () => { cancelAnimationFrame(id); io.disconnect(); removeEventListener("pointermove", move); };
  }, []);
  const c = cuts[cut];
  const snip = () => { setCut((n) => (n + 1) % cuts.length); turn.current.v += 9; };
  return (
    <section ref={box} className="relative isolate overflow-hidden md:h-[calc(100svh-40px)] md:max-h-[1040px] md:min-h-[540px]">
      <Blob color={c.blobA} seed={1} className="absolute top-[-6%] right-[-18%] -z-10 w-[92vw] md:top-[-16%] md:right-[-10%] md:w-[58vw]" />
      <Blob color={c.blobB} seed={5} className="absolute top-[38%] right-[-44%] -z-10 w-[92vw] md:top-[40%] md:right-[-14%] md:w-[42vw]" />

      <div className="wrap relative z-10 pt-32 md:pointer-events-none md:absolute md:inset-0 md:flex md:flex-col md:justify-center md:pt-20">
        <h1 className="brush text-[clamp(3.4rem,17.2vw,8rem)] leading-[0.8] md:text-[clamp(4rem,min(11.6vw,19.5svh),12.4rem)] tracking-[-0.02em]">
          <span className="sr-only">Ideas in Motion.</span>
          <span aria-hidden="true" className="block -rotate-6"><Brush text="Ideas" /></span>
          <span aria-hidden="true" className="mt-[0.1em] block -rotate-6 pl-[0.5em] whitespace-nowrap"><Brush text="in" at={5} /> <span className="text-lime transition-colors duration-500" style={{ color: c.id === "curls" ? undefined : c.blobB === "#6d2bff" || c.blobB === "#2f5bff" ? c.blobA : c.blobB }}><Brush text="Motion." at={7} /></span></span>
        </h1>
        <p className="mt-12 max-w-[25ch] text-[clamp(1.15rem,1.6vw,1.5rem)] leading-snug md:mt-[5.7vw]">A creative studio for bold brands, odd ideas and things people remember.</p>
        <div className="mt-7 flex flex-wrap gap-3 md:pointer-events-auto md:self-start">
          <Link href="/work/" className="btn">Explore our work</Link>
          <button type="button" onClick={snip} className="btn btn-white"><Scissors />New haircut</button>
        </div>
      </div>

      <div
        className="relative mx-auto mt-2 h-[112vw] w-full max-w-[640px] cursor-grab touch-pan-y active:cursor-grabbing md:absolute md:top-6 md:right-[-5%] md:h-full md:w-[56%] md:max-w-none"
        onPointerDown={(e) => { turn.current.held = true; last.current = { x: e.clientX, t: e.timeStamp }; e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { if (!turn.current.held) return; const dx = e.clientX - last.current.x, dt = Math.max(8, e.timeStamp - last.current.t); turn.current.x += dx * 0.0085; turn.current.v = (dx * 0.0085 * 1000) / dt; last.current = { x: e.clientX, t: e.timeStamp }; }}
        onPointerUp={() => { turn.current.held = false; }} onPointerCancel={() => { turn.current.held = false; }}
      >
        <div className={`absolute inset-0 grid place-items-center transition-opacity duration-500 ${ready ? "opacity-0" : "opacity-100"}`}><Photo photo={photos.bust} alt="Plaster bust wearing violet wraparound glasses, with hair made of colourful balls, rings and cubes" sizes="(min-width: 768px) 50vw, 90vw" priority className="h-[86%] w-auto object-contain" /></div>
        {mode === "on" && <Suspense fallback={null}><div className={`absolute inset-0 transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}><Scene cut={cut} turn={turn} tilt={tilt} running={seen} onReady={done} /></div></Suspense>}
        <svg viewBox="0 0 130 110" className="pointer-events-none absolute top-[3%] left-[6%] w-[23%] -rotate-12 md:top-[9%] md:left-[15%] md:w-[17%]" fill="none" stroke={c.blobB === "#6d2bff" ? "#b9ff2c" : c.blobB} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path pathLength="1" className="doodle" d="M18 84C14 62 11 44 8 26c12 12 21 23 31 34C44 40 50 24 59 8c8 17 15 32 21 49 12-12 23-22 37-31-5 19-8 36-11 56" /><path pathLength="1" className="doodle" style={{ animationDelay: "1.5s" }} d="M19 99c29-7 58-9 87-5" /></svg>
        <p aria-live="polite" className="pointer-events-none absolute right-[8%] bottom-[7%] md:right-[13%] md:bottom-[13%]"><span key={cut} className="slap brush block bg-ink px-5 pt-1 pb-2 text-[clamp(1.5rem,2.6vw,2.7rem)] leading-tight text-plaster">{c.name}</span></p>
      </div>
    </section>
  );
}

function Brush({ text, at = 0 }: { text: string; at?: number }) {
  return <>{[...text].map((ch, i) => <span key={i} className="ink-in inline-block" style={{ animationDelay: `${(at + i) * 55}ms` }}>{ch}</span>)}</>;
}
const Scissors = () => <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><circle cx="6" cy="6.5" r="3" /><circle cx="6" cy="17.5" r="3" /><path d="m8.6 8.2 12 8.6M8.6 15.8l12-8.6" /></svg>;
