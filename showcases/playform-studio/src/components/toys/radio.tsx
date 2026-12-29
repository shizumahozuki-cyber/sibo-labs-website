"use client";

import { useEffect, useRef, useState } from "react";

const paint = ["#ff5a1f", "#6d2bff", "#ffc81f", "#1a0f1c", "#f3f0ea", "#b9ff2c", "#2f5bff", "#ff5cab"];
const scale = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];
const ring = (r: number, lobes: number, amp: number) => { const n = 96; let d = ""; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, q = r + Math.sin(a * lobes) * amp; d += `${i ? "L" : "M"}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; } return d + "Z"; };

/** Type a host's name: it becomes a set of rings and a short jingle. */
export function RadioToy() {
  const [name, setName] = useState("Nina");
  const [hit, setHit] = useState(-1);
  const [on, setOn] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  let last = -1;
  const letters = [...name.toLowerCase().replace(/[^\p{L}]/gu, "")].slice(0, 9).map((c, i) => { let hue = (c.charCodeAt(0) + i * 3) % 8; if (hue === last) hue = (hue + 3) % 8; last = hue; return { c, hue }; });
  useEffect(() => () => { timers.current.forEach(clearTimeout); audio.current?.close(); }, []);
  const play = () => {
    timers.current.forEach(clearTimeout); timers.current = []; if (!letters.length) return; setOn(true);
    let ctx: AudioContext | null = null; try { ctx = audio.current ??= new AudioContext(); void ctx.resume(); } catch { ctx = null; }
    const tune = [...letters, ...letters.slice(0, 2)];
    tune.forEach(({ c }, i) => {
      const at = i * 0.21; timers.current.push(setTimeout(() => setHit(i % letters.length), at * 1000));
      if (!ctx) return; const f = 220 * 2 ** (scale[c.charCodeAt(0) % 10] / 12), t = ctx.currentTime + at + 0.03;
      for (const [type, mul, vol] of [["triangle", 1, 0.2], ["sine", 2, 0.07]] as const) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = f * mul; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.001, t + 0.42); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.45); }
    });
    timers.current.push(setTimeout(() => { setHit(-1); setOn(false); }, tune.length * 210 + 300));
  };
  return (
    <div className="grid items-center gap-10 md:grid-cols-2">
      <svg viewBox="-215 -215 430 430" className="mx-auto w-full max-w-[560px]" role="img" aria-label={`Rings drawn from the name ${name || "nobody"}`}>
        {letters.map(({ c, hue }, i) => { const n = letters.length, r = 200 - (i * 165) / n, k = c.charCodeAt(0) + i; return <path key={i} d={ring(r, 3 + (k % 10), 4 + (k % 7) * 1.7)} fill={paint[hue]} style={{ transform: `scale(${hit === i ? 1.07 : 1}) rotate(${k * 9 + (hit === i ? 14 : 0)}deg)`, transition: "transform .18s, d .4s" }} />; })}
        <circle r="17" fill="#1a0f1c" />
      </svg>
      <form onSubmit={(e) => { e.preventDefault(); play(); }}>
        <h3 className="mid">Get your own rings</h3>
        <label htmlFor="host" className="mt-6 block text-lg font-bold">Your name on air</label>
        <input id="host" value={name} maxLength={12} autoComplete="off" onChange={(e) => setName(e.target.value)} className="mt-2 w-full border-b-[5px] border-current bg-transparent pb-1 font-display text-[clamp(2rem,4.6vw,4.2rem)] tracking-[-0.04em] outline-none focus-visible:border-violet" />
        <button className="btn btn-ink mt-7" disabled={!letters.length}>{on ? "On air" : "Play the jingle"}</button>
        <p className="mt-4 max-w-[36ch]">Every letter sets one ring and one note. Plays sound.</p>
      </form>
    </div>
  );
}
