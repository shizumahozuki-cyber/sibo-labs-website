"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { Photo, type PhotoSource } from "@showcases/shared/photo";

type Props = { photo: PhotoSource; drawing: PhotoSource; alt: string; className?: string; imgClass?: string; priority?: boolean; intro?: boolean; children?: ReactNode; controlsClass?: string };

/** One view, two states: the line drawing and the finished building, traced from the same camera. */
export function Wipe({ photo, drawing, alt, className = "", imgClass = "", priority, intro, children, controlsClass = "" }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const at = useRef(0);
  const [x, setX] = useState(0);
  const [drag, setDrag] = useState(false);

  const put = useCallback((v: number) => { at.current = Math.min(100, Math.max(0, v)); setX(at.current); }, []);

  const glide = useCallback((to: number, ms = 1700) => {
    cancelAnimationFrame(frame.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { put(to); return; }
    const from = at.current;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      const e = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
      put(from + (to - from) * e);
      if (t < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }, [put]);

  useEffect(() => {
    if (!intro || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const first = requestAnimationFrame(() => put(100));
    const id = setTimeout(() => glide(0, 2600), 900);
    return () => { cancelAnimationFrame(first); clearTimeout(id); cancelAnimationFrame(frame.current); };
  }, [intro, glide, put]);

  const move = (e: PointerEvent) => {
    if (!drag || !box.current) return;
    const r = box.current.getBoundingClientRect();
    put(((e.clientX - r.left) / r.width) * 100);
  };
  const keys = (e: KeyboardEvent) => {
    const d = { ArrowLeft: -5, ArrowRight: 5, Home: -100, End: 100 }[e.key];
    if (d === undefined) return;
    e.preventDefault();
    cancelAnimationFrame(frame.current);
    put(at.current + d);
  };
  const isDrawing = x > 50;
  return (
    <div ref={box} data-paper={x > 12 || undefined} className={`group/wipe relative overflow-hidden bg-bone ${className}`} onPointerMove={move} onPointerUp={() => setDrag(false)} onPointerCancel={() => setDrag(false)}>
      <Photo photo={photo} alt={alt} priority={priority} className={`size-full object-cover ${imgClass}`} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }} aria-hidden="true">
        <Photo photo={drawing} alt="" priority={priority} className={`size-full object-cover ${imgClass}`} />
      </div>
      <div
        role="slider" tabIndex={0} aria-label="Reveal the drawing" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(x)}
        aria-valuetext={`${Math.round(x)}% drawing, ${Math.round(100 - x)}% photograph`}
        onKeyDown={keys}
        onPointerDown={(e) => { cancelAnimationFrame(frame.current); setDrag(true); e.currentTarget.setPointerCapture(e.pointerId); }}
        className="absolute inset-y-0 z-10 w-11 -translate-x-1/2 cursor-ew-resize touch-pan-y focus-visible:outline-none [&:focus-visible>span]:bg-clay"
        style={{ left: `clamp(10px, ${x}%, calc(100% - 10px))`, opacity: x < 0.5 || x > 99.5 ? 0 : 1 }}
      >
        <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-ink" />
      </div>
      {children}
      <div className={`absolute z-20 flex rounded-full bg-white p-1 text-[0.9375rem] ${controlsClass || "right-5 bottom-5"}`} role="group" aria-label="View as">
        {[["Photograph", 0], ["Drawing", 100]].map(([label, to]) => {
          const on = (to === 100) === isDrawing;
          return <button key={label} type="button" aria-pressed={on} onClick={() => glide(to as number)} className={`min-h-10 rounded-full px-4 transition-colors duration-500 ${on ? "bg-ink text-white" : "text-ink hover:bg-bone"}`}>{label}</button>;
        })}
      </div>
    </div>
  );
}
