"use client";

import { useState } from "react";

const mix = (a: string, b: string, t: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); const x = h(a), y = h(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(" ")})`; };

/** The live poster: worse weather, better poster. */
export function WeatherToy() {
  const [v, setV] = useState(72);
  const t = v / 100; const state = v < 25 ? ["Too nice", "Festival cancelled. Go outside."] : v < 50 ? ["Hmm", "One cloud. We are not getting our hopes up."] : v < 78 ? ["Promising", "Tickets are printed. Umbrellas are ready."] : ["It's on!", "Two nights, one leaking roof. Bring boots."];
  const sky = t < 0.5 ? mix("#ffc81f", "#ff5cab", t * 2) : mix("#ff5cab", "#1b1470", (t - 0.5) * 2);
  return (
    <div className="grid items-center gap-10 md:grid-cols-[1fr_1fr]">
      <svg viewBox="0 0 480 600" className="mx-auto w-full max-w-[480px] shadow-[0_30px_60px_-20px_rgb(0_0_0/.5)]" role="img" aria-label={`Festival poster. ${state[0]}. ${state[1]}`}>
        <defs><clipPath id="sheet"><rect width="480" height="600" /></clipPath></defs>
        <g clipPath="url(#sheet)">
          <rect width="480" height="600" fill={sky} />
          <g style={{ transform: `translate(${300 + t * 90}px, ${170 + t * 330}px)`, transition: "transform .6s cubic-bezier(.3,1.3,.5,1)" }}><g style={{ animation: "turn 30s linear infinite" }}>{Array.from({ length: 14 }, (_, i) => <path key={i} d="M-15-108 0-168 15-108Z" transform={`rotate(${(i * 360) / 14})`} fill="#ff5a1f" />)}</g><circle r="92" fill="#ff5a1f" /></g>
          {[[-20, 120, 1.15, 0.2], [250, 60, 1, 0.42], [90, 230, 1.35, 0.6], [270, 290, 0.9, 0.78]].map(([x, y, s, at], i) => <g key={i} style={{ transform: `translate(${t > at ? x : x + (i % 2 ? 420 : -420)}px, ${y}px) scale(${s})`, transition: "transform .8s cubic-bezier(.2,.9,.3,1)" }}><path d="M20 110a46 46 0 0 1 10-90 62 62 0 0 1 116 6 44 44 0 0 1 38 84Z" fill={i % 2 ? "#f3f0ea" : "#b9ff2c"} /></g>)}
          <g stroke="#fff" strokeWidth="7" strokeLinecap="round" style={{ transform: `skewX(${-t * 24}deg)` }}>{Array.from({ length: 46 }, (_, i) => <path key={i} d={`M${40 + ((i * 97) % 700)} ${-60 + ((i * 61) % 640)}v34`} opacity={t > 0.45 + (i % 12) * 0.045 ? 1 : 0} style={{ animation: `fall .42s ${-(i % 7) * 0.06}s linear infinite`, transition: "opacity .3s" }} />)}</g>
          {t > 0.78 && <path d="M330 150 220 330h70l-40 130 150-190h-78l52-120Z" fill="#ffc81f" style={{ animation: "sway .5s steps(2) infinite", transformOrigin: "310px 300px" }} />}
          <g style={{ transform: `skewX(${-t * 14}deg)`, transformOrigin: "0 600px", transition: "transform .4s" }} fill={t > 0.55 ? "#fff" : "#0c0a12"} fontFamily="var(--font-display)" letterSpacing="-5"><text x="34" y="488" fontSize="92">Bad</text><text x="34" y="566" fontSize="78">Weather</text></g>
        </g>
      </svg>
      <div>
        <h3 className="mid" aria-live="polite">{state[0]}</h3><p className="mt-3 max-w-[26ch] text-2xl leading-snug">{state[1]}</p>
        <label htmlFor="bad" className="mt-9 block text-lg font-bold">How bad is it out there?</label>
        <input id="bad" type="range" min="0" max="100" value={v} onChange={(e) => setV(+e.target.value)} aria-valuetext={state[0]} className="fat mt-4 w-full" /><p className="mt-3 flex justify-between"><span>Lovely</span><span>Terrible</span></p>
      </div>
    </div>
  );
}
