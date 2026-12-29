"use client";

import { useState } from "react";
import { editions } from "@/data/cars";
import { charge, power, range } from "@/lib/physics";

/** Pick where you arrive and where you want to leave. */
export function ChargeTool() {
  const [from, setFrom] = useState(12), [to, setTo] = useState(80); const e = editions[0]; const min = charge(e, from, to), km = (range(e, 110, 20) * (to - from)) / 100;
  const W = 1000, H = 300, X = (s: number) => s * 10, Y = (p: number) => H - (p / 360) * H; const path = (a: number, b: number) => { let d = ""; for (let s = a; s <= b; s++) d += `${d ? "L" : "M"}${X(s)} ${Y(power(s)).toFixed(1)}`; return d; };
  return (
    <div className="grid items-end gap-x-14 gap-y-10 lg:grid-cols-[1fr_1.8fr]">
      <div><p className="flex items-end gap-4" aria-live="polite"><span className="num text-[clamp(5rem,10vw,10rem)] leading-[0.8]">{Math.round(min)}</span><span className="pb-1 text-lg">minutes</span></p><p className="t-lead mt-5 max-w-[30ch]">Adds about {Math.round(km / 5) * 5} km at a steady 110 km/h.</p>
        {[["Arrive with", from, (v: number) => setFrom(Math.min(v, to - 5))], ["Leave with", to, (v: number) => setTo(Math.max(v, from + 5))]].map(([label, v, set]) => <div key={label as string} className="mt-5"><label className="flex justify-between"><span>{label as string}</span><span className="text-white tabular-nums">{v as number}%</span></label><input type="range" min="2" max="100" value={v as number} aria-label={label as string} onChange={(x) => (set as (n: number) => void)(+x.target.value)} className="dial" style={{ "--v": `${v}%` } as React.CSSProperties} /></div>)}
      </div>
      <figure className="min-w-0"><svg viewBox={`-4 -20 ${W + 70} ${H + 56}`} className="w-full overflow-visible" role="img" aria-label="Charging power falls as the battery fills: 340 kW up to 42 percent, 150 kW at 80 percent">
        {[0, 100, 200, 300].map((p) => <g key={p}><path d={`M0 ${Y(p)}H${W}`} stroke="#1e2329" /><text className="tick-y" x={W + 8} y={Y(p) + 6} fill="#8b96a3" fontSize="18">{p}{p === 300 ? " kW" : ""}</text></g>)}
        <path d={`${path(from, to)}L${X(to)} ${H}L${X(from)} ${H}Z`} fill="#a5d8ff" opacity=".16" /><path d={path(1, 100)} fill="none" stroke="#5d6874" strokeWidth="2" /><path d={path(from, to)} fill="none" stroke="#a5d8ff" strokeWidth="4" />
        {[from, to].map((s, i) => <g key={i}><path d={`M${X(s)} ${H}V${Y(power(s))}`} stroke="#fff" /><circle cx={X(s)} cy={Y(power(s))} r="6" fill="#fff" /><text className="tick-x" x={X(s)} y={H + 30} fill="#fff" fontSize="18" textAnchor={s > 95 ? "end" : "middle"}>{s}%</text></g>)}
      </svg><figcaption className="mt-5 md:mt-2 text-steel">Charging power against battery level. The first half is the quick half.</figcaption></figure>
    </div>
  );
}
