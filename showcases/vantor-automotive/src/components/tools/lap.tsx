"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { editions } from "@/data/cars";
import { track, TRACK_KM } from "@/data/track";
import { lap } from "@/lib/physics";

const time = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, "0")}`;
const hue = (v: number) => { const t = Math.max(0, Math.min(1, v < 160 ? (v - 88) / 144 : 0.5 + (v - 160) / 180)); const a = [255, 68, 39], b = [70, 160, 255], c = [255, 255, 255]; const m = t < 0.5 ? a.map((x, i) => x + (c[i] - x) * t * 2) : c.map((x, i) => x + (b[i] - x) * (t - 0.5) * 2); return `rgb(${m.map(Math.round).join(" ")})`; };

/** Every lap here is worked out from grip, power and weight. The dots run in real time, four times as fast. */
export function LapTool() {
  const [pick, setPick] = useState(2); const laps = useMemo(() => editions.map((e) => lap(e, track, TRACK_KM * 1000)), []); const me = laps[pick];
  const dots = useRef<(SVGCircleElement | null)[]>([]), v = useRef<HTMLSpanElement>(null), t = useRef<HTMLSpanElement>(null), cursor = useRef<SVGLineElement>(null), box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let id = 0, on = false; let base = performance.now(); const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const place = (sec: number) => { laps.forEach((l, k) => { const at = sec % l.time; let lo = 0, hi = l.points.length - 1; while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (l.points[mid].t <= at) lo = mid; else hi = mid - 1; } const p = l.points[lo], q = l.points[(lo + 1) % l.points.length]; const f = Math.min(1, (at - p.t) / Math.max(1e-3, (q.t > p.t ? q.t : l.time) - p.t)); const d = dots.current[k]; d?.setAttribute("cx", String(p.x + (q.x - p.x) * f)); d?.setAttribute("cy", String(p.y + (q.y - p.y) * f)); if (k === pick) { if (v.current) v.current.textContent = String(Math.round(p.v)); if (t.current) t.current.textContent = time(at); const x = (p.s / (TRACK_KM * 1000)) * 1000; cursor.current?.setAttribute("x1", String(x)); cursor.current?.setAttribute("x2", String(x)); } }); };
    if (calm) { place(12); return; }
    const tick = (n: number) => { place(((n - base) / 1000) * 4); if (on) id = requestAnimationFrame(tick); };
    const io = new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) { base = performance.now(); id = requestAnimationFrame(tick); } }); if (box.current) io.observe(box.current);
    return () => { on = false; cancelAnimationFrame(id); io.disconnect(); };
  }, [laps, pick]);
  const Y = (k: number) => 150 - ((k - 60) / 250) * 140;
  return (
    <div ref={box}>
      <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[1.9fr_1fr]">
        <svg viewBox="50 30 890 480" className="w-full" role="img" aria-label={`Track map coloured by speed for the ${editions[pick].name}`}>
          <path d={`M${track.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("L")}Z`} fill="none" stroke="#171b20" strokeWidth="24" strokeLinejoin="round" />
          {me.points.map((p, i) => { const q = me.points[(i + 1) % me.points.length]; return <path key={i} d={`M${p.x.toFixed(1)} ${p.y.toFixed(1)}L${q.x.toFixed(1)} ${q.y.toFixed(1)}`} stroke={hue(p.v)} strokeWidth="6" strokeLinecap="round" />; })}
          <path d="M296 452v36" stroke="#fff" strokeWidth="3" />
          {laps.map((_, k) => <circle key={k} ref={(d) => { dots.current[k] = d; }} r={k === pick ? 12 : 7} fill={k === pick ? "#fff" : "#6b7681"} stroke="#000" strokeWidth="4" />)}
        </svg>
        <div className="grid content-between gap-8">
          <ul>{editions.map((e, i) => <li key={e.slug}><button type="button" aria-pressed={i === pick} onClick={() => setPick(i)} className="group flex w-full items-baseline justify-between border-b border-slate py-4 text-left text-steel transition-colors hover:text-white aria-pressed:border-white aria-pressed:text-white"><span className="t-mid">{e.short}</span><span className="num text-[clamp(1.8rem,2.6vw,2.8rem)] !text-inherit">{time(laps[i].time)}</span></button></li>)}</ul>
          <dl className="flex gap-10"><div className="flex flex-col-reverse"><dt className="text-steel">km/h now</dt><dd><span ref={v} className="num text-5xl">0</span></dd></div><div className="flex flex-col-reverse"><dt className="text-steel">lap clock</dt><dd><span ref={t} className="num text-5xl">0:00.0</span></dd></div></dl>
        </div>
      </div>
      <figure className="mt-10"><svg viewBox="0 0 1000 170" preserveAspectRatio="none" className="h-40 w-full" role="img" aria-label={`Speed along the lap, between ${Math.round(me.slow)} and ${Math.round(me.top)} km/h`}>{laps.map((l, k) => k !== pick && <path key={k} d={`M${l.points.map((p) => `${((p.s / (TRACK_KM * 1000)) * 1000).toFixed(1)} ${Y(p.v).toFixed(1)}`).join("L")}`} fill="none" stroke="#323a42" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />)}<path d={`M${me.points.map((p) => `${((p.s / (TRACK_KM * 1000)) * 1000).toFixed(1)} ${Y(p.v).toFixed(1)}`).join("L")}`} fill="none" stroke="#a5d8ff" strokeWidth="2.5" vectorEffect="non-scaling-stroke" /><line ref={cursor} y1="0" y2="170" stroke="#fff" strokeWidth="1" vectorEffect="non-scaling-stroke" /></svg><figcaption className="mt-3 text-steel">Speed over one lap of the {TRACK_KM} km test loop. Slowest corner {Math.round(me.slow)} km/h, fastest point {Math.round(me.top)} km/h. Dots run at four times real speed.</figcaption></figure>
    </div>
  );
}
