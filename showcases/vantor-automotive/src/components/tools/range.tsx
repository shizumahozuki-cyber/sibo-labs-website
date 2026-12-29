"use client";

import { useState } from "react";
import type { Edition } from "@/data/cars";
import { range } from "@/lib/physics";

export function RangeTool({ edition: e }: { edition: Edition }) {
  const [v, setV] = useState(110), [c, setC] = useState(20); const km = Math.round(range(e, v, c) / 5) * 5, best = range(e, 60, 20); const W = 1000, H = 260;
  const pts = Array.from({ length: 45 }, (_, i) => { const s = 40 + i * 4.55; return `${((s - 40) / 200) * W} ${H - (range(e, s, c) / 1150) * H}`; });
  return (
    <div className="grid items-end gap-x-14 gap-y-10 lg:grid-cols-[1fr_1.6fr]">
      <div><p className="flex items-end gap-4" aria-live="polite"><span className="num text-[clamp(5rem,9.5vw,9.5rem)] leading-[0.8]">{km}</span><span className="pb-1 text-lg">km</span></p>
        <label className="mt-9 flex justify-between"><span>Steady speed</span><span className="text-white tabular-nums">{v} km/h</span></label><input aria-label="Steady speed" type="range" min="40" max="240" step="5" value={v} onChange={(x) => setV(+x.target.value)} className="dial" style={{ "--v": `${(v - 40) / 2}%` } as React.CSSProperties} />
        <label className="mt-4 flex justify-between"><span>Outside</span><span className="text-white tabular-nums">{c} °C</span></label><input aria-label="Outside temperature" type="range" min="-20" max="40" step="1" value={c} onChange={(x) => setC(+x.target.value)} className="dial" style={{ "--v": `${((c + 20) / 60) * 100}%` } as React.CSSProperties} />
      </div>
      <figure className="min-w-0"><svg viewBox={`-4 -12 ${W + 60} ${H + 50}`} className="w-full overflow-visible" role="img" aria-label={`Range falls from about ${Math.round(best / 10) * 10} km at 60 km/h as speed rises`}>{[0, 500, 1000].map((y) => <g key={y}><path d={`M0 ${H - (y / 1150) * H}H${W}`} stroke="#1e2329" /><text className="tick-y" x={W + 8} y={H - (y / 1150) * H + 6} fill="#8b96a3" fontSize="18">{y}</text></g>)}<path d={`M${pts.join("L")}`} fill="none" stroke="#a5d8ff" strokeWidth="4" /><circle cx={((v - 40) / 200) * W} cy={H - (range(e, v, c) / 1150) * H} r="9" fill="#fff" />{[60, 110, 160, 210].map((s) => <text key={s} className="tick-x" x={((s - 40) / 200) * W} y={H + 30} fill="#8b96a3" fontSize="18" textAnchor="middle">{s} km/h</text>)}</svg><figcaption className="mt-5 md:mt-2 text-steel">Worked out from drag, weight, tyres and heating. Air is the expensive part.</figcaption></figure>
    </div>
  );
}
