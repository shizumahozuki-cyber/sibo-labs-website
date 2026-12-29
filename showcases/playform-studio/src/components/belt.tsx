"use client";

import { useState } from "react";

/** A running strip between rooms. It waits while the pointer is on it, and the round button stops it for good. */
export function Belt({ items, bg, fg, tilt = 0 }: { items: string[]; bg: string; fg: string; tilt?: number }) {
  const [held, setHeld] = useState(false);
  const run = (hidden: boolean) => <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>{items.map((t, i) => <li key={i} className="flex items-center font-display text-[clamp(1.4rem,3vw,3rem)] tracking-[-0.03em] whitespace-nowrap"><span className="px-6">{t}</span><svg viewBox="-12 -12 24 24" className="size-[0.7em]" aria-hidden="true"><path d="M0-12 3.5-3.5 12 0 3.5 3.5 0 12-3.5 3.5-12 0-3.5-3.5Z" fill="currentColor" /></svg></li>)}</ul>;
  return <div className="relative z-20 -mx-[3vw] overflow-hidden py-4" style={{ background: bg, color: fg, transform: `rotate(${tilt}deg)` }}><div className="belt flex w-max" style={held ? { animationPlayState: "paused" } : undefined}>{run(false)}{run(true)}</div><button type="button" onClick={() => setHeld(!held)} aria-label={held ? "Start the moving words" : "Stop the moving words"} className="absolute top-1/2 right-[calc(3vw+12px)] grid size-11 -translate-y-1/2 place-items-center rounded-full transition-transform duration-200 hover:scale-110 active:scale-90 motion-reduce:hidden" style={{ background: fg, color: bg }}><svg viewBox="0 0 20 20" className="size-5" fill="currentColor" aria-hidden="true">{held ? <path d="M6 3.5 16.5 10 6 16.5Z" /> : <path d="M5 4h3.6v12H5zM11.4 4H15v12h-3.6z" />}</svg></button></div>;
}
