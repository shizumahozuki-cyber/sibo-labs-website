"use client";

import { useRef, useState } from "react";

/** The lamp opens as the pointer comes closer. */
export function MothToy() {
  const [close, setClose] = useState(0.12);
  const [stay, setStay] = useState(false);
  const near = stay ? 1 : close;
  const box = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => { const b = box.current?.getBoundingClientRect(); if (!b) return; const d = Math.hypot(e.clientX - (b.left + b.width / 2), e.clientY - (b.top + b.height * 0.44)); setClose(Math.max(0, Math.min(1, 1.15 - d / Math.min(620, b.width * 0.62)))); };
  const wing = (side: number, i: number) => { const fold = 82 - i * 12, open = -26 + i * 40; return <g key={`${side}${i}`} style={{ transform: `scaleX(${side}) rotate(${fold + (open - fold) * near}deg)`, transition: "transform .5s cubic-bezier(.3,1.25,.5,1)" }}><path d={`M8 0A${96 - i * 13} ${96 - i * 13} 0 0 1 ${200 - i * 26} 0Z`} fill={["#ffb91f", "#ffd35c", "#ffe9ad"][i]} opacity={0.55 + near * 0.45} /></g>; };
  return (
    <div ref={box} onPointerMove={move} onPointerDown={move} onPointerLeave={() => setClose(0.05)} className="relative -mx-[clamp(18px,4vw,64px)] grid min-h-[620px] touch-pan-y place-items-center overflow-hidden bg-[#0d0a05] text-[#ffd98a]">
      <span className="pointer-events-none absolute top-[44%] left-1/2 size-[min(150vw,1250px)] -translate-1/2 rounded-full transition-opacity duration-500" style={{ opacity: near * 0.95, background: "radial-gradient(circle, rgb(255 190 60 / .6), rgb(255 160 30 / .2) 34%, transparent 66%)" }} />
      <svg viewBox="-260 -240 520 480" className="relative w-[min(92vw,640px)]" role="img" aria-label={near > 0.6 ? "Lamp with its wings open, shining" : "Lamp with its wings folded, dim"}>
        <path d="M0 40V240" stroke="#6b5426" strokeWidth="9" />{[0, 1, 2].map((i) => [wing(1, i), wing(-1, i)])}
        <ellipse rx="25" ry="58" cy="6" fill="#fff6dc" opacity={0.35 + near * 0.65} /><path d="M-8-50Q-34-98-62-104M8-50Q34-98 62-104" fill="none" stroke="#ffd98a" strokeWidth="6" strokeLinecap="round" /><g fill="#0d0a05"><circle cx="-9" cy="-24" r="4.5" /><circle cx="9" cy="-24" r="4.5" /></g>
      </svg>
      <div className="absolute inset-x-0 bottom-8 grid justify-items-center gap-3 px-5 text-center"><p className="text-xl" aria-live="polite">{near > 0.75 ? "Hello, you." : near > 0.35 ? "It noticed you." : "Come closer."}</p><button type="button" className="btn" style={{ background: "#ffb91f" }} aria-pressed={stay} onClick={() => setStay((s) => !s)}>{stay ? "Let it sleep" : "Keep it open"}</button></div>
    </div>
  );
}
