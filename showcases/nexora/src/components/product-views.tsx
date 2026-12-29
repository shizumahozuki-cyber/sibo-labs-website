"use client";

import { useEffect, useRef, useState } from "react";

const steps = [["New order", 6, 14], ["Read order", 27, 14], ["Stock?", 49, 14], ["Reserve", 73, 5], ["Ask buyer", 73, 27], ["Confirm", 73, 47]] as const;
const links = ["M21 20H27", "M42 20H49", "M64 20C69 20 68 11 73 11", "M64 20C69 20 68 33 73 33", "M80.5 39V47"];

export function RelayView() {
  const [on, setOn] = useState(2);
  const [ask, setAsk] = useState(true);
  return (
    <div className="flex h-full flex-col">
      <div className="relative min-h-[260px] flex-1 overflow-x-auto rounded-2xl bg-[#060b1d] [background-image:radial-gradient(#1b2752_1px,transparent_1px)] [background-size:22px_22px]">
        <svg viewBox="0 0 96 64" className="h-full min-h-[260px] w-full min-w-[560px]" role="group" aria-label="Workflow">
          {links.map((d, i) => { const off = !ask && (i === 3 || i === 4); return <g key={d} fill="none" opacity={off ? 0.2 : 1}><path d={d} stroke="#2a3c80" strokeWidth=".7" /><path d={d} stroke="#4fe3ff" strokeWidth=".7" className="flow" style={{ strokeDasharray: "1 3" }} /></g>; })}
          {steps.map(([n, x, y], i) => { const off = !ask && i > 3; return (
            <g key={n} role="button" tabIndex={0} aria-pressed={on === i} aria-label={n} onClick={() => setOn(i)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOn(i); } }} transform={`translate(${x} ${y})`} opacity={off ? 0.25 : 1} className="cursor-pointer">
              <rect width="15.5" height="12" rx="2.4" fill={on === i ? "#2f6bff" : "#111c45"} stroke={on === i ? "#9cc0ff" : "#33479a"} strokeWidth=".4" /><text x="7.75" y="7.2" textAnchor="middle" className="fill-ice text-[2.7px] font-medium">{n}</text>
            </g>); })}
        </svg>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#101a3f] p-4">
        <div><p className="font-medium">{steps[on][0]}</p><p className="text-fog">{["Starts when mail arrives in the orders inbox.", "Lens reads items, amounts and the delivery date.", "Checks stock and open purchase orders.", "Holds the goods for 48 hours.", "Writes to the buyer when stock is short.", "Continues when the buyer answers."][on]}</p></div>
        <label className="flex min-h-11 cursor-pointer items-center gap-3"><input type="checkbox" checked={ask} onChange={(e) => setAsk(e.target.checked)} className="peer sr-only" /><span className="relative h-7 w-12 rounded-full bg-[#26346d] transition-colors peer-checked:bg-cyan peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cyan after:absolute after:top-1 after:left-1 after:size-5 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-5" />Ask a person when stock is short</label>
      </div>
    </div>
  );
}

const fields = [
  { id: "a", name: "Policy holder", value: "Ilse Moreau", sure: 99, box: "left-[8%] top-[21%] w-[38%]" },
  { id: "b", name: "Date of damage", value: "14 May", sure: 96, box: "left-[56%] top-[21%] w-[30%]" },
  { id: "c", name: "Cause", value: "Burst pipe, kitchen", sure: 88, box: "left-[8%] top-[41%] w-[56%]" },
  { id: "d", name: "Claimed amount", value: "2,340.00", sure: 71, box: "left-[56%] top-[72%] w-[32%]" },
];
export function LensView() {
  const [on, setOn] = useState("d");
  const [min, setMin] = useState(85);
  return (
    <div className="grid h-full gap-4 md:grid-cols-[1fr_1.05fr]">
      <div className="relative min-h-[300px] rounded-2xl bg-[#eef1fa] p-[6%] text-[#1a2340]" aria-hidden="true">
        <p className="text-[0.9rem] font-semibold">Claim form, page 1</p>
        {[[8, 21, 34], [56, 21, 22], [8, 41, 52], [8, 52, 78], [8, 59, 70], [56, 72, 26]].map(([x, y, w], i) => <span key={i} className="absolute h-[2.5%] rounded-full bg-[#aeb8d2]" style={{ left: `${x + 1.5}%`, top: `${y + 2.2}%`, width: `${w}%` }} />)}
        {fields.map((f) => <span key={f.id} className={`absolute h-[8%] rounded-md border-2 transition-all duration-300 ${f.box} ${on === f.id ? (f.sure < min ? "border-[#e08a00] bg-[#ffd48f80]" : "border-electric bg-[#2f6bff33]") : "border-[#2f6bff55]"}`} />)}
      </div>
      <div className="flex flex-col">
        <ul className="grid gap-2">{fields.map((f) => { const low = f.sure < min; return <li key={f.id}><button type="button" aria-pressed={on === f.id} onPointerEnter={() => setOn(f.id)} onFocus={() => setOn(f.id)} onClick={() => setOn(f.id)} className="w-full rounded-xl border border-transparent bg-[#101a3f] px-4 py-3 text-left aria-pressed:border-[#4567dd]"><span className="flex justify-between gap-3 text-[0.9375rem] text-fog"><span>{f.name}</span><span className={`font-mono ${low ? "text-amber" : "text-cyan"}`}>{f.sure}%</span></span><span className="flex justify-between gap-3"><span className="font-medium">{f.value}</span><span className="text-[0.9375rem] text-fog">{low ? "Needs a look" : "Accepted"}</span></span></button></li>; })}</ul>
        <div className="mt-auto pt-5"><label htmlFor="lens-min" className="flex justify-between"><span>Ask a person below</span><output className="font-mono">{min}%</output></label><input id="lens-min" type="range" className="dial" min={60} max={99} value={min} onChange={(e) => setMin(Number(e.target.value))} style={{ "--v": `${((min - 60) / 39) * 100}%` } as React.CSSProperties} /></div>
      </div>
    </div>
  );
}

export function GridView() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [stop, setStop] = useState(false);
  const [count, setCount] = useState(0);
  const paused = useRef(false);
  useEffect(() => { paused.current = stop; }, [stop]);
  useEffect(() => {
    const c = ref.current, g = c?.getContext("2d");
    if (!c || !g) return;
    const W = 32, H = 14, heat = new Float32Array(W * H);
    let raf = 0, last = 0, t = 0, vis = true;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = () => {
      const r = c.getBoundingClientRect(), d = Math.min(2, devicePixelRatio);
      if (c.width !== Math.round(r.width * d)) { c.width = Math.round(r.width * d); c.height = Math.round(r.height * d); }
      const w = c.width / W, h = c.height / H, p = Math.max(1.5, w * 0.1);
      g.clearRect(0, 0, c.width, c.height);
      let n = 0;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const v = heat[y * W + x]; if (v > 0.12) n++;
        const k = Math.min(1, v);
        g.fillStyle = v < 0.05 ? "#0f1838" : `rgb(${Math.round(30 + 49 * k)} ${Math.round(60 + 167 * k * k)} ${Math.round(150 + 105 * k)})`;
        g.beginPath(); g.roundRect(x * w + p, y * h + p, w - 2 * p, h - 2 * p, Math.min(w, h) * 0.2); g.fill();
      }
      return n;
    };
    let told = false;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!vis || now - last < 60) return;
      last = now; t += 0.045;
      for (let i = 0; i < heat.length; i++) heat[i] *= paused.current ? 0.8 : 0.945;
      if (!paused.current) for (let q = 0; q < 3; q++) { const cx = W / 2 + Math.sin(t * (0.5 + q * 0.23) + q * 2) * W * 0.42, cy = H / 2 + Math.cos(t * (0.6 + q * 0.17) + q) * H * 0.38; for (let k = 0; k < 7; k++) { const x = Math.round(cx + (Math.random() - 0.5) * 7), y = Math.round(cy + (Math.random() - 0.5) * 5); if (x >= 0 && y >= 0 && x < W && y < H) heat[y * W + x] = Math.min(1.1, heat[y * W + x] + 0.5); } }
      const n = draw();
      if (n && !told) { told = true; setCount(n); } else if (Math.random() < 0.18 || paused.current) setCount(n);
    };
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; });
    io.observe(c);
    if (calm) { for (let i = 0; i < heat.length; i++) heat[i] = Math.max(0, Math.sin(i * 0.7) * Math.cos(i * 0.13)); setCount(draw()); } else raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);
  return (
    <div className="flex h-full flex-col">
      <canvas ref={ref} className="min-h-[240px] w-full flex-1 rounded-2xl bg-[#060b1d]" role="img" aria-label="Simulated map of running agents" />
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#101a3f] p-4">
        <dl className="flex gap-9 tabular-nums"><div><dt className="text-[0.9375rem] text-fog">Agents working</dt><dd className="font-mono text-[1.35rem]">{count}</dd></div><div><dt className="text-[0.9375rem] text-fog">State</dt><dd className={`font-mono text-[1.35rem] ${stop ? "text-amber" : "text-cyan"}`}>{stop ? "Stopped" : "Running"}</dd></div></dl>
        <button type="button" aria-pressed={stop} onClick={() => setStop(!stop)} className={`btn ${stop ? "" : "bg-amber! hover:shadow-none!"}`}>{stop ? "Resume all agents" : "Stop all agents"}</button>
      </div>
      <p className="mt-3 text-[0.9375rem] text-fog">Simulated activity.</p>
    </div>
  );
}
