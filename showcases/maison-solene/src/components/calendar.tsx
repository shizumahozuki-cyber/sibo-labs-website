"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

/** Local calendar days as YYYY-MM-DD text, so time zones never shift a date. */
export const key = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const parse = (k: string) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
export const addDays = (k: string, n: number) => { const d = parse(k); d.setDate(d.getDate() + n); return key(d); };
export const nightsBetween = (a: string, b: string) => Math.round((parse(b).getTime() - parse(a).getTime()) / 864e5);
export const long = (k: string) => parse(k).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });

export const MIN_NIGHTS = 2;
const week = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

export function Calendar({ today, from, to, onChange }: { today: string; from: string | null; to: string | null; onChange: (from: string | null, to: string | null) => void }) {
  const start = parse(from ?? today);
  const [view, setView] = useState({ y: start.getFullYear(), m: start.getMonth() });
  const [cursor, setCursor] = useState(from ?? today);
  const [hover, setHover] = useState<string | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    grid.current?.querySelector<HTMLButtonElement>(`[data-day="${cursor}"]`)?.focus();
  }, [cursor, view]);

  const pick = (k: string) => {
    if (!from || to || k <= from) return onChange(k, null);
    if (nightsBetween(from, k) < MIN_NIGHTS) return;
    onChange(from, k);
  };
  const keys = (e: KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = addDays(cursor, step);
    if (next < today) return;
    const d = parse(next);
    const off = (d.getFullYear() - view.y) * 12 + d.getMonth() - view.m;
    if (off < 0 || off > 1) setView({ y: d.getFullYear(), m: d.getMonth() });
    moved.current = true;
    setCursor(next);
  };
  const shift = (n: number) => { const d = new Date(view.y, view.m + n, 1); setView({ y: d.getFullYear(), m: d.getMonth() }); };
  const t = parse(today);
  const atStart = view.y === t.getFullYear() && view.m === t.getMonth();
  const end = to ?? (from && hover && hover > from ? hover : null);

  const month = (offset: number) => {
    const first = new Date(view.y, view.m + offset, 1);
    const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    const lead = (first.getDay() + 6) % 7;
    return (
      <div className={offset ? "hidden md:block" : ""} key={offset}>
        <p className="text-center text-[1.2rem]" id={`month-${offset}`}>{first.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</p>
        <div className="mt-4 grid grid-cols-7 text-center text-[0.9375rem] text-[#7a6a52]" aria-hidden="true">{week.map((w) => <span key={w} className="py-1.5">{w}</span>)}</div>
        <div role="group" aria-labelledby={`month-${offset}`} className="grid grid-cols-7">
          {Array.from({ length: days }, (_, i) => {
            const k = key(new Date(first.getFullYear(), first.getMonth(), i + 1));
            const past = k < today;
            const short = !!from && !to && k > from && nightsBetween(from, k) < MIN_NIGHTS;
            const edge = k === from || k === to;
            const mid = !!from && !!end && k > from && k < end;
            return (
              <button key={k} type="button" data-day={k} disabled={past} tabIndex={k === cursor ? 0 : -1} aria-pressed={edge || mid} aria-disabled={short || undefined}
                aria-label={`${long(k)}${k === from ? ", arrival" : k === to ? ", departure" : ""}`}
                onClick={() => { setCursor(k); pick(k); }} onPointerEnter={() => setHover(k)} onFocus={() => setHover(k)}
                style={i === 0 ? { gridColumnStart: lead + 1 } : undefined}
                className={`relative grid aspect-square min-h-11 w-full place-items-center tabular-nums transition-colors disabled:text-[#c9bca4] ${edge ? "text-ivory" : "enabled:hover:text-bronze"} ${mid || (edge && end && from !== end) ? `before:absolute before:inset-y-[12%] before:-z-10 before:bg-sand ${k === from ? "before:right-0 before:left-1/2" : k === end ? "before:right-1/2 before:left-0" : "before:inset-x-0"}` : ""} isolate`}>
                {edge && <span className="absolute inset-[8%] -z-10 rounded-full bg-ink" />}
                <span className={short ? "text-[#b3a488]" : ""}>{i + 1}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };
  return (
    <div ref={grid} onKeyDown={keys} onPointerLeave={() => setHover(null)} className="relative">
      <div className="absolute inset-x-0 top-0 z-10 flex justify-between">
        <button type="button" onClick={() => shift(-1)} disabled={atStart} aria-label="Previous month" className="-mt-2 grid size-11 place-items-center disabled:opacity-25"><svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
        <button type="button" onClick={() => shift(1)} aria-label="Next month" className="-mt-2 grid size-11 place-items-center"><svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
      </div>
      <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">{month(0)}{month(1)}</div>
    </div>
  );
}
