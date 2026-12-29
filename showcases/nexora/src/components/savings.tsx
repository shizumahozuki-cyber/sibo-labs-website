"use client";

import { useState, type CSSProperties } from "react";

const inputs = [
  { id: "tasks", label: "Tasks a day", min: 10, max: 600, step: 10, unit: "" },
  { id: "minutes", label: "Minutes for each one today", min: 1, max: 45, step: 1, unit: " min" },
  { id: "share", label: "Share an agent could finish", min: 5, max: 90, step: 5, unit: "%" },
  { id: "review", label: "Minutes to review a finished one", min: 0, max: 10, step: 0.5, unit: " min" },
] as const;

/** Plain arithmetic on the visitor's own numbers. No claimed results. */
export function Savings() {
  const [v, setV] = useState<Record<string, number>>({ tasks: 120, minutes: 12, share: 60, review: 1.5 });
  const days = 21;
  const before = (v.tasks * v.minutes * days) / 60;
  const auto = v.tasks * (v.share / 100);
  const after = (((v.tasks - auto) * v.minutes + auto * v.review) * days) / 60;
  const back = before - after;
  const f = (n: number) => Math.round(n).toLocaleString("en-US");
  return (
    <div className="grid gap-x-20 gap-y-12 lg:grid-cols-2">
      <div className="grid content-start gap-7">
        {inputs.map((i) => (
          <div key={i.id}>
            <label htmlFor={`s-${i.id}`} className="flex items-baseline justify-between gap-6 text-[1.125rem]"><span>{i.label}</span><output htmlFor={`s-${i.id}`} className="font-mono text-[1.25rem] tabular-nums">{v[i.id]}{i.unit}</output></label>
            <input id={`s-${i.id}`} type="range" className="dial" min={i.min} max={i.max} step={i.step} value={v[i.id]} onChange={(e) => setV({ ...v, [i.id]: Number(e.target.value) })} style={{ "--v": `${((v[i.id] - i.min) / (i.max - i.min)) * 100}%` } as CSSProperties} />
          </div>
        ))}
      </div>
      <div className="flex flex-col" aria-live="polite">
        <p className="text-[1.125rem]">{back >= 0 ? "Hours your team gets back each month" : "Reviewing would cost more than it saves by"}</p>
        <p className="font-display text-[clamp(5rem,12vw,10.5rem)] leading-[0.9] font-bold tracking-[-0.06em] tabular-nums">{f(Math.abs(back))}</p>
        <div className="mt-9 grid gap-3">
          {[["Today", before, "#ffffff59"], ["With Nexora", after, "#ffffff"]].map(([l, n, c]) => <div key={l as string}><div className="flex justify-between tabular-nums"><span>{l}</span><span className="font-mono">{f(n as number)} h</span></div><div className="mt-1.5 h-4 rounded bg-black/20"><div className="h-full rounded transition-[width] duration-500" style={{ width: `${Math.min(100, ((n as number) / Math.max(before, after, 1)) * 100)}%`, background: c as string }} /></div></div>)}
        </div>
        <p className="mt-7 max-w-[52ch]">Based on {days} working days: tasks times minutes, minus the finished share, plus the time to review it. Your numbers, our arithmetic, no promises.</p>
      </div>
    </div>
  );
}
