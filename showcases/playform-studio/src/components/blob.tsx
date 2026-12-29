"use client";

import { useEffect, useRef } from "react";

/** A soft shape that keeps changing its mind. Drawn once on the server, moved on the client. */
export function Blob({ color, seed, className = "" }: { color: string; seed: number; className?: string }) {
  const path = useRef<SVGPathElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0, on = true; const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) { cancelAnimationFrame(id); id = requestAnimationFrame(tick); } });
    const tick = (t: number) => { path.current?.setAttribute("d", shape(seed, t / 1000)); if (on) id = requestAnimationFrame(tick); };
    if (path.current) io.observe(path.current);
    return () => { cancelAnimationFrame(id); io.disconnect(); };
  }, [seed]);
  return <svg viewBox="0 0 600 600" className={`pointer-events-none ${className}`} aria-hidden="true"><path ref={path} d={shape(seed, 0)} fill={color} style={{ transition: "fill .5s" }} /></svg>;
}

function shape(seed: number, t: number) {
  const n = 9, pts: [number, number][] = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; const r = 205 + 62 * Math.sin(a * 2 + seed + t * 0.32) + 30 * Math.sin(a * 3 - seed * 2 - t * 0.47); pts.push([300 + Math.cos(a) * r, 300 + Math.sin(a) * r]); }
  let d = "";
  for (let i = 0; i < n; i++) { const [p0, p1, p2, p3] = [-1, 0, 1, 2].map((k) => pts[(i + k + n) % n]); if (!i) d = `M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`; d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`; }
  return d + "Z";
}
