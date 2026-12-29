"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { editions, type Edition } from "@/data/cars";
import { launch, surfaces, type Surface } from "@/lib/physics";

type Result = { name: string; ground: string; t: number };
/** One car on one surface. A new choice mounts a fresh run. */
function Run({ e, s, pick, runs, onRun }: { e: Edition; s: Surface; pick: number; runs: Result[]; onRun: (r: Result) => void }) {
  const [state, setState] = useState<"ready" | "go" | "done" | "lifted">("ready");
  const run = useMemo(() => launch(e, s.grip), [e, s]);
  const speed = useRef<HTMLSpanElement>(null), clock = useRef<HTMLSpanElement>(null), gee = useRef<HTMLSpanElement>(null), line = useRef<SVGPathElement>(null), dot = useRef<SVGCircleElement>(null), needle = useRef<HTMLDivElement>(null);
  const raf = useRef(0), held = useRef(false);
  const W = 1000, H = 360, T = 14; const X = (t: number) => (t / T) * W, Y = (v: number) => H - (v / 210) * H;
  const curve = (r: typeof run, to = 1e9) => r.t.reduce((d, t, i) => (t <= to ? d + `${i ? "L" : "M"}${X(t).toFixed(1)} ${Y(r.v[i]).toFixed(1)}` : d), "");
  const others = useMemo(() => editions.map((x) => launch(x, s.grip)), [s]);
  const show = (i: number) => { const v = run.v[i], t = run.t[i]; if (speed.current) speed.current.textContent = String(Math.round(v)); if (clock.current) clock.current.textContent = t.toFixed(2); if (gee.current) gee.current.textContent = run.g[i].toFixed(2); line.current?.setAttribute("d", curve(run, t)); dot.current?.setAttribute("cx", String(X(t))); dot.current?.setAttribute("cy", String(Y(v))); if (needle.current) needle.current.style.transform = `scaleX(${v / 200})`; };
  const stop = (how: "done" | "lifted") => { cancelAnimationFrame(raf.current); held.current = false; setState(how); };
  const start = () => {
    if (held.current) return; held.current = true; setState("go"); const t0 = performance.now(); let i = 0;
    const tick = (now: number) => { const t = (now - t0) / 1000; while (i < run.t.length - 1 && run.t[i + 1] <= t) i++; show(i); if (i >= run.t.length - 1) { onRun({ name: e.short, ground: s.name.toLowerCase(), t: run.to100 }); stop("done"); return; } if (held.current) raf.current = requestAnimationFrame(tick); };
    raf.current = requestAnimationFrame(tick);
  };
  const lift = () => { if (held.current) stop("lifted"); };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  return (
    <>
      <div className="mt-8 grid items-end gap-x-12 gap-y-8 lg:grid-cols-[auto_1fr]">
        <div><p className="flex items-end gap-4"><span ref={speed} className="num block min-w-[2.05ch] text-[clamp(7rem,17vw,17rem)] leading-[0.76]">0</span><span className="pb-1 text-lg">km/h</span></p>
          <div className="mt-7 h-1 bg-slate"><div ref={needle} className="h-1 origin-left bg-ice" style={{ transform: "scaleX(0)" }} /></div>
          <dl className="mt-5 flex gap-10"><div className="flex flex-col-reverse"><dt className="text-steel">seconds</dt><dd><span ref={clock} className="num text-4xl">0.00</span></dd></div><div className="flex flex-col-reverse"><dt className="text-steel">g</dt><dd><span ref={gee} className="num text-4xl">0.00</span></dd></div></dl></div>
        <figure className="min-w-0"><svg viewBox={`-6 -14 ${W + 60} ${H + 52}`} className="w-full overflow-visible" role="img" aria-label={`Speed over time for the ${e.name} on ${s.name.toLowerCase()} ground: 100 km/h after ${run.to100.toFixed(1)} seconds`}>
          {[0, 100, 200].map((v) => <g key={v}><path d={`M0 ${Y(v)}H${W}`} stroke="#1e2329" /><text className="tick-y" x={W + 8} y={Y(v) + 5} fill="#8b96a3" fontSize="17">{v}</text></g>)}{[2, 4, 6, 8, 10, 12].map((t) => <text key={t} className="tick-x" x={X(t)} y={H + 28} fill="#8b96a3" fontSize="17" textAnchor="middle">{t} s</text>)}
          {others.map((o, i) => <path key={i} d={curve(o)} fill="none" stroke={i === pick ? "#7b8794" : "#4a535d"} strokeWidth="1.5" strokeDasharray={i === pick ? "none" : "3 6"} />)}
          <path ref={line} fill="none" stroke="#a5d8ff" strokeWidth="4" strokeLinejoin="round" /><circle ref={dot} r="8" fill="#fff" cx="0" cy={H} />
        </svg></figure>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
        <button type="button" className="btn !min-h-16 min-w-56 touch-none select-none text-lg" onPointerDown={start} onPointerUp={lift} onPointerLeave={lift} onPointerCancel={lift} onKeyDown={(k) => { if ((k.key === " " || k.key === "Enter") && !k.repeat) { k.preventDefault(); start(); } }} onKeyUp={(k) => { if (k.key === " " || k.key === "Enter") lift(); }} onContextMenu={(k) => k.preventDefault()}>{state === "go" ? "Hold on" : state === "lifted" ? "Hold it to 200" : state === "done" ? "Go again" : "Hold to launch"}</button>
        <p aria-live="polite" className="max-w-[46ch]">{state === "done" ? <>100 km/h after <strong className="font-medium text-white">{run.to100.toFixed(2)} s</strong>{run.to200 ? <>, 200 km/h after <strong className="font-medium text-white">{run.to200.toFixed(2)} s</strong></> : ", and 200 km/h is out of reach on this surface"}.</> : state === "lifted" ? "You lifted. Keep the button down until 200 km/h." : "Press and hold. Letting go is lifting off."}</p>
        {runs.length > 0 && <ol className="flex flex-wrap gap-x-6 gap-y-1 text-steel lg:ml-auto" aria-label="Your last runs">{runs.map((r, i) => <li key={i} className="tabular-nums">{r.name}, {r.ground}: {r.t.toFixed(2)} s</li>)}</ol>}
      </div>
    </>
  );
}

/** Hold the button to launch. The run is calculated, not played back: grip, power, weight and drag decide the time. */
export function LaunchTool() {
  const [pick, setPick] = useState(0), [ground, setGround] = useState(0), [runs, setRuns] = useState<Result[]>([]);
  const tab = "relative min-h-12 px-4 text-steel transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:scale-x-0 after:bg-ice after:transition-transform hover:text-white aria-pressed:text-white aria-pressed:after:scale-x-100";
  return (
    <div>
      <div className="flex flex-wrap justify-between gap-x-10 border-b border-slate"><div role="group" aria-label="Model" className="flex">{editions.map((x, i) => <button key={x.slug} type="button" className={tab} aria-pressed={i === pick} onClick={() => setPick(i)}>{x.short}</button>)}</div><div role="group" aria-label="Surface" className="flex">{surfaces.map((x, i) => <button key={x.id} type="button" className={tab} aria-pressed={i === ground} onClick={() => setGround(i)}>{x.name}</button>)}</div></div>
      <Run key={`${pick}-${ground}`} e={editions[pick]} s={surfaces[ground]} pick={pick} runs={runs} onRun={(r) => setRuns((old) => [r, ...old].slice(0, 4))} />
    </div>
  );
}
