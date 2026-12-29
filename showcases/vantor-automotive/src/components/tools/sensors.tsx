"use client";

import { useRef, useState } from "react";
import { Photo } from "@showcases/shared/photo";
import { photos } from "@/data/photos";

/** Sensor fields around the car, seen from above. Position in metres from the middle of the car, angle clockwise from straight ahead. */
const sensors = [
  { id: "Front radar", x: 0, y: -2.4, a: 0, w: 22, r: 30 }, { id: "Front cameras", x: 0, y: -0.9, a: 0, w: 100, r: 15 }, { id: "Left camera", x: -1.0, y: -0.7, a: -90, w: 120, r: 9 }, { id: "Right camera", x: 1.0, y: -0.7, a: 90, w: 120, r: 9 },
  { id: "Left rear radar", x: -0.8, y: 1.7, a: -142, w: 80, r: 14 }, { id: "Right rear radar", x: 0.8, y: 1.7, a: 142, w: 80, r: 14 }, { id: "Rear camera", x: 0, y: 1.8, a: 180, w: 110, r: 10 }, { id: "Left door sensor", x: -0.95, y: 0.2, a: -90, w: 176, r: 2.4 }, { id: "Right door sensor", x: 0.95, y: 0.2, a: 90, w: 176, r: 2.4 },
];
const rad = (d: number) => ((d - 90) * Math.PI) / 180;

/** Drag the cyclist: the sensors that can see them light up. */
export function SensorTool() {
  const svg = useRef<SVGSVGElement>(null); const [p, setP] = useState({ x: -4.6, y: 4.4 }); const hold = useRef(false);
  const seen = sensors.filter((s) => { const dx = p.x - s.x, dy = p.y - s.y, d = Math.hypot(dx, dy); let a = (Math.atan2(dy, dx) * 180) / Math.PI + 90 - s.a; a = ((a + 540) % 360) - 180; return d <= s.r && Math.abs(a) <= s.w / 2; });
  const near = Math.max(0, Math.hypot(Math.max(0, Math.abs(p.x) - 1.1), Math.max(0, Math.abs(p.y) - 2.2)));
  const move = (e: React.PointerEvent) => { if (!hold.current) return; const b = svg.current?.getBoundingClientRect(); if (!b) return; const k = 24 / b.width; setP({ x: Math.max(-11.4, Math.min(11.4, (e.clientX - b.left) * k - 12)), y: Math.max(-7, Math.min(7, (e.clientY - b.top) * k - 7.5)) }); };
  return (
    <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[2fr_1fr]">
      <div className="relative self-start overflow-hidden rounded-[3px] bg-[#040506]"><span className="absolute top-1/2 left-1/2 w-[18.3%] -translate-1/2 rotate-180"><Photo photo={photos.top} alt="" sizes="(min-width: 1024px) 12vw, 18vw" className="w-full mix-blend-screen" /></span>
        <svg ref={svg} viewBox="-12 -7.5 24 15" className="relative block w-full touch-none" role="group" aria-label="Area around the car, seen from above" onPointerMove={move} onPointerUp={() => { hold.current = false; }} onPointerDown={(e) => { hold.current = true; e.currentTarget.setPointerCapture(e.pointerId); move(e); }}>
          {[4, 8, 12].map((r) => <circle key={r} r={r} fill="none" stroke="#1b2026" strokeWidth=".03" />)}
          {sensors.map((s) => { const on = seen.includes(s), a = rad(s.a - s.w / 2), b = rad(s.a + s.w / 2); return <path key={s.id} d={`M${s.x} ${s.y}L${s.x + Math.cos(a) * s.r} ${s.y + Math.sin(a) * s.r}A${s.r} ${s.r} 0 0 1 ${s.x + Math.cos(b) * s.r} ${s.y + Math.sin(b) * s.r}Z`} fill={on ? "#a5d8ff" : "#8b96a3"} fillOpacity={on ? 0.17 : 0.03} stroke={on ? "#a5d8ff" : "#2a3138"} strokeWidth=".035" style={{ transition: "fill-opacity .25s, stroke .25s" }} />; })}
          {seen.map((s) => <path key={s.id} d={`M${s.x} ${s.y}L${p.x} ${p.y}`} stroke="#a5d8ff" strokeWidth=".04" strokeDasharray=".16 .14" />)}
          <g transform={`translate(${p.x} ${p.y})`} className="cursor-grab"><circle r=".95" fill={near < 1.5 ? "#ff4427" : "#fff"} fillOpacity=".16" /><g fill="none" stroke={near < 1.5 ? "#ff8a75" : "#fff"} strokeWidth=".09" strokeLinecap="round" strokeLinejoin="round"><circle cx="-.36" cy=".22" r=".24" /><circle cx=".36" cy=".22" r=".24" /><path d="M-.36.22-.12-.12H.24L.36.22M-.12-.12 0 .22H-.36M.24-.12.2-.3H.32" /></g><circle cx=".02" cy="-.42" r=".1" fill={near < 1.5 ? "#ff8a75" : "#fff"} /></g>
        </svg>
      </div>
      <div className="grid content-between gap-6"><div aria-live="polite"><p className="t-mid text-white">{near < 0.05 ? "That is the car." : near < 1.5 ? "Too close. The door will not open." : seen.length ? `Seen by ${seen.length} ${seen.length === 1 ? "sensor" : "sensors"}` : "Out of reach"}</p><p className="mt-2 text-steel tabular-nums">{near.toFixed(1)} m from the body</p><ul className="mt-6">{sensors.map((s) => <li key={s.id} className={`flex items-center gap-3 border-b border-slate py-2 transition-colors ${seen.includes(s) ? "text-white" : "text-steel"}`}><span className={`size-1.5 rounded-full ${seen.includes(s) ? "bg-ice" : "bg-slate"}`} />{s.id}</li>)}</ul></div>
        <div className="grid grid-cols-2 gap-x-6" role="group" aria-label="Move the cyclist">{([["Across", "x", 11], ["Along", "y", 7]] as const).map(([n, k, m]) => <label key={k}>{n}<input type="range" min={-m} max={m} step="0.2" value={p[k]} onChange={(e) => setP({ ...p, [k]: +e.target.value })} className="dial" style={{ "--v": `${((p[k] + m) / (2 * m)) * 100}%` } as React.CSSProperties} /></label>)}</div></div>
    </div>
  );
}
