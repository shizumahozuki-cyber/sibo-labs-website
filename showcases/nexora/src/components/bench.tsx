"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

type Line = { t: string; k?: "ok" | "warn" | "you" };
type Phase = "idle" | "run" | "hold" | "done";

const jobs = [
  { id: "invoice", name: "Check an invoice", text: "Reads it, compares it, asks when it must.", nodes: ["Read", "Match", "Check", "Approve", "File"] },
  { id: "reply", name: "Answer a customer", text: "Looks up the order, drafts the reply.", nodes: ["Read", "Look up", "Policy", "Draft", "Send"] },
  { id: "route", name: "Plan deliveries", text: "Finds a shorter round, live in your browser.", nodes: ["Load", "Order", "Improve", "Verify", "Publish"] },
] as const;

/** Runs a list of steps with pauses, and can wait for a decision. */
function useRunner() {
  const [node, setNode] = useState(-1);
  const [log, setLog] = useState<Line[]>([]);
  const [phase, setPhase] = useState<Phase>("idle");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const clear = useCallback(() => { timers.current.forEach(clearTimeout); timers.current = []; }, []);
  useEffect(() => clear, [clear]);
  const play = useCallback((steps: { node: number; line: Line; wait: number; act?: () => void }[], end: Phase) => {
    clear();
    setPhase("run");
    const quick = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let at = 0;
    steps.forEach((s, i) => {
      at += quick ? 40 : s.wait;
      timers.current.push(setTimeout(() => { setNode(s.node); setLog((l) => [...l, s.line]); s.act?.(); if (i === steps.length - 1) setPhase(end); }, at));
    });
  }, [clear]);
  const reset = useCallback(() => { clear(); setNode(-1); setLog([]); setPhase("idle"); }, [clear]);
  return { node, log, phase, play, reset, say: (l: Line) => setLog((x) => [...x, l]) };
}

function Nodes({ names, at, phase }: { names: readonly string[]; at: number; phase: Phase }) {
  return (
    <ol className="flex items-center gap-1.5 sm:gap-2.5" aria-label="Steps">
      {names.map((n, i) => {
        const done = i < at || (i === at && phase === "done"), on = i === at && phase !== "done";
        return (
          <li key={n} className="flex min-w-0 flex-1 items-center gap-1.5 last:flex-none sm:gap-2.5">
            <span className={`rounded-lg border px-2 py-1.5 text-[0.8125rem] whitespace-nowrap transition-colors duration-300 sm:px-3 sm:text-[0.9375rem] ${on ? (phase === "hold" ? "border-amber bg-amber text-void" : "border-cyan bg-cyan text-void") : done ? "border-electric bg-[#132457] text-ice" : "border-line text-fog"}`}>{n}</span>
            {i < names.length - 1 && <svg viewBox="0 0 60 4" preserveAspectRatio="none" className="hidden h-1 min-w-2 flex-1 sm:block" aria-hidden="true"><path d="M0 2h60" stroke={i < at ? "#2f6bff" : "#1d2a52"} strokeWidth="2" /><path d="M0 2h60" stroke="#4fe3ff" strokeWidth="2" className={i === at - 1 && phase === "run" ? "flow" : "opacity-0"} /></svg>}
          </li>
        );
      })}
    </ol>
  );
}

function Log({ log, phase }: { log: Line[]; phase: Phase }) {
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { const b = end.current?.parentElement; if (b) b.scrollTop = b.scrollHeight; }, [log]);
  return (
    <div role="log" aria-label="What the agent did" className="mono h-[190px] overflow-y-auto rounded-2xl bg-[#050917] p-4 leading-[1.75] lg:h-full">
      {log.length === 0 && <p className="text-fog">Press run to start. Each step is written here.</p>}
      {log.map((l, i) => <p key={i} className={`enter flex gap-3 ${l.k === "warn" ? "text-amber" : l.k === "ok" ? "text-cyan" : l.k === "you" ? "text-[#c9b3ff]" : "text-ice"}`}><span className="shrink-0 text-[#5d6fa8]">{String(i + 1).padStart(2, "0")}</span><span className="min-w-0">{l.t}</span></p>)}
      {phase === "run" && <p className="caret pl-8" aria-hidden="true" />}
      <div ref={end} />
    </div>
  );
}

const Frame = ({ stage, log }: { stage: ReactNode; log: ReactNode }) => <div className="mt-5 grid gap-4 lg:grid-cols-[1.35fr_1fr]"><div className="min-h-[340px] min-w-0">{stage}</div><div className="min-w-0 lg:h-[400px]">{log}</div></div>;

function Invoice() {
  const r = useRunner();
  const [marks, setMarks] = useState<string[]>([]);
  const mark = (m: string) => () => setMarks((x) => [...x, m]);
  const start = () => {
    r.reset(); setMarks([]);
    r.play([
      { node: 0, wait: 350, line: { t: "Opened invoice HP-20418.pdf, one page" } },
      { node: 0, wait: 700, act: mark("vendor"), line: { t: "Supplier: Harbor Paper Co." } },
      { node: 0, wait: 600, act: mark("total"), line: { t: "Total: 570.00, due in 30 days" } },
      { node: 1, wait: 900, act: mark("po"), line: { t: "Found purchase order 4471 for 450.00" } },
      { node: 2, wait: 900, act: mark("tape"), line: { t: "Difference of 120.00: tape is not on the order", k: "warn" } },
      { node: 3, wait: 800, line: { t: "Over the 50.00 limit. Waiting for a person.", k: "warn" } },
    ], "hold");
  };
  const decide = (yes: boolean) => {
    r.say({ t: yes ? "You approved the extra 120.00" : "You asked to query the supplier", k: "you" });
    r.play(yes ? [{ node: 4, wait: 700, line: { t: "Payment of 570.00 scheduled" } }, { node: 4, wait: 700, line: { t: "Filed with your approval attached", k: "ok" } }]
      : [{ node: 4, wait: 700, line: { t: "Drafted a question to Harbor Paper Co." } }, { node: 4, wait: 700, line: { t: "Invoice parked until they answer", k: "ok" } }], "done");
  };
  const hl = (m: string, warn = false) => `rounded px-1 -mx-1 transition-[background-color,box-shadow] duration-500 ${marks.includes(m) ? (warn ? "bg-[#ffd48f] shadow-[0_0_0_2px_#e08a00]" : "bg-[#cdeeff] shadow-[0_0_0_2px_#2f9bff]") : ""}`;
  return (
    <>
      <Nodes names={jobs[0].nodes} at={r.node} phase={r.phase} />
      <Frame log={<Log log={r.log} phase={r.phase} />} stage={
        <div className="relative flex h-full flex-col rounded-2xl bg-[#e9eefb] p-4 text-[#111a33] sm:p-7">
          <div className="mx-auto w-full max-w-[440px] flex-1 bg-white p-5 text-[0.9375rem] shadow-[0_12px_40px_-16px_rgb(10_20_60/0.4)] sm:p-7">
            <div className="flex justify-between gap-4"><div><p className={`inline-block font-semibold ${hl("vendor")}`}>Harbor Paper Co.</p><p className="text-[#5c6785]">Pier 9, Port Marin</p></div><div className="text-right"><p className="font-semibold">Invoice HP-20418</p><p className={`inline-block text-[#5c6785] ${hl("po")}`}>Your order 4471</p></div></div>
            <table className="mt-6 w-full tabular-nums"><tbody><tr className="border-y border-[#dde3f1]"><td className="py-2">Kraft boxes, 300</td><td className="py-2 text-right">450.00</td></tr><tr className="border-b border-[#dde3f1]"><td className="py-2"><span className={hl("tape", true)}>Packing tape, 40 rolls</span></td><td className="py-2 text-right"><span className={hl("tape", true)}>120.00</span></td></tr><tr><td className="pt-3 font-semibold">Total</td><td className="pt-3 text-right font-semibold"><span className={hl("total")}>570.00</span></td></tr></tbody></table>
          </div>
          <div className="mt-4 flex min-h-[52px] flex-wrap items-center justify-center gap-3">
            {r.phase === "hold" ? <><button type="button" className="btn enter bg-[#111a33]! text-white!" onClick={() => decide(true)}>Approve 570.00</button><button type="button" className="btn enter bg-white! text-[#111a33]! shadow-[inset_0_0_0_1px_#aeb9d6]!" onClick={() => decide(false)}>Ask the supplier</button></>
              : <button type="button" className="btn bg-electric! text-white!" disabled={r.phase === "run"} onClick={start}>{r.phase === "idle" ? "Run this job" : r.phase === "run" ? "Working" : "Run again"}</button>}
          </div>
        </div>} />
    </>
  );
}

const drafts = {
  Short: "Hi Dana, your lamp left our Port Marin depot this morning and should arrive tomorrow before noon. Sorry for the wait. I have refunded the 9.00 delivery fee.",
  Warm: "Hi Dana, thank you for writing, and sorry you were left wondering. Your lamp missed Tuesday's van, but it left our depot this morning and should be with you tomorrow before noon. The delivery fee of 9.00 is on its way back to you. If tomorrow does not suit, just reply with a better day.",
  Formal: "Dear Ms. Whitfield, your order 88213 was dispatched this morning and is expected tomorrow before 12:00. We apologise for the delay. In line with our delivery promise, the fee of 9.00 has been refunded.",
};
function Reply() {
  const r = useRunner();
  const [tone, setTone] = useState<keyof typeof drafts>("Warm");
  const [shown, setShown] = useState(0);
  const full = drafts[tone];
  const typing = r.node >= 3;
  useEffect(() => {
    if (!typing || shown >= full.length) return;
    const quick = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setTimeout(() => setShown((s) => (quick ? full.length : Math.min(full.length, s + 3))), 16);
    return () => clearTimeout(id);
  }, [typing, shown, full]);
  const start = () => { r.reset(); setShown(0); r.play([
    { node: 0, wait: 350, line: { t: "Message from Dana Whitfield about an order" } },
    { node: 1, wait: 800, line: { t: "Order 88213: brass lamp, promised Tuesday" } },
    { node: 1, wait: 700, line: { t: "Carrier: left the depot at 7:40 today" } },
    { node: 2, wait: 800, line: { t: "Policy: refund the fee when more than a day late" } },
    { node: 3, wait: 700, line: { t: "Draft ready. You decide when it goes.", k: "warn" } },
  ], "hold"); };
  return (
    <>
      <Nodes names={jobs[1].nodes} at={r.node} phase={r.phase} />
      <Frame log={<Log log={r.log} phase={r.phase} />} stage={
        <div className="flex h-full flex-col rounded-2xl bg-[#0a1230] p-4 sm:p-6">
          <div className="max-w-[88%] self-start rounded-2xl rounded-bl-sm bg-[#1a2756] px-5 py-3.5"><p className="text-[0.875rem] text-fog">Dana</p><p>Hello, my lamp was meant to arrive on Tuesday. It is Thursday. Is it lost?</p></div>
          <div className="mt-4 min-h-[180px] max-w-[92%] self-end rounded-2xl rounded-br-sm bg-electric px-5 py-3.5">
            {typing ? <><p className="text-[0.875rem] text-[#cfe0ff]">{r.phase === "done" ? "Reply" : "Draft"}</p><p className={shown < full.length ? "caret" : ""} aria-live="off">{full.slice(0, shown)}</p></> : <p className="text-[#cfe0ff]">{r.phase === "run" ? "Looking things up first" : "The reply will be written here."}</p>}
          </div>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
            <div role="group" aria-label="Tone of the reply" className="flex rounded-xl bg-[#060b1d] p-1">{(Object.keys(drafts) as (keyof typeof drafts)[]).map((t) => <button key={t} type="button" aria-pressed={tone === t} disabled={r.phase === "done"} onClick={() => { setTone(t); setShown(0); if (r.phase === "hold") r.say({ t: `Rewritten in a ${t.toLowerCase()} tone`, k: "you" }); }} className="min-h-11 rounded-lg px-4 text-fog aria-pressed:bg-[#223374] aria-pressed:text-ice">{t}</button>)}</div>
            {r.phase === "hold" ? <button type="button" className="btn enter" onClick={() => { setShown(full.length); r.say({ t: "You approved the reply", k: "you" }); r.play([{ node: 4, wait: 600, line: { t: "Marked as sent (demo only, nothing left your browser)", k: "ok" } }], "done"); }}>Approve reply</button> : <button type="button" className="btn" disabled={r.phase === "run"} onClick={start}>{r.phase === "idle" ? "Run this job" : r.phase === "run" ? "Working" : "Run again"}</button>}
          </div>
        </div>} />
    </>
  );
}

type P = { x: number; y: number };
const depot: P = { x: 50, y: 33 };
const seeded: P[] = [[12, 14], [83, 11], [30, 52], [91, 48], [22, 30], [66, 20], [74, 56], [41, 9], [8, 47], [60, 45]].map(([x, y]) => ({ x, y }));
const gap = (a: P, b: P) => Math.hypot(a.x - b.x, a.y - b.y);
const lengthOf = (o: number[], s: P[]) => { const p = [depot, ...o.map((i) => s[i]), depot]; let d = 0; for (let i = 1; i < p.length; i++) d += gap(p[i - 1], p[i]); return d * 0.62; };
const nearest = (s: P[]) => { const left = new Set(s.map((_, i) => i)), out: number[] = []; let at = depot; while (left.size) { let b = -1; left.forEach((i) => { if (b < 0 || gap(at, s[i]) < gap(at, s[b])) b = i; }); out.push(b); left.delete(b); at = s[b]; } return out; };
/** One improving 2-opt move, or null when none is left. */
const improve = (o: number[], s: P[]) => { const now = lengthOf(o, s); for (let i = 0; i < o.length - 1; i++) for (let j = i + 1; j < o.length; j++) { const n = [...o.slice(0, i), ...o.slice(i, j + 1).reverse(), ...o.slice(j + 1)]; if (lengthOf(n, s) < now - 0.01) return n; } return null; };

function Route() {
  const r = useRunner();
  const [stops, setStops] = useState(seeded);
  const [order, setOrder] = useState(seeded.map((_, i) => i));
  const [first, setFirst] = useState(() => lengthOf(seeded.map((_, i) => i), seeded));
  const now = lengthOf(order, stops);
  const shuffle = () => { r.reset(); const s: P[] = []; while (s.length < 10) { const p = { x: 6 + Math.random() * 88, y: 7 + Math.random() * 52 }; if (gap(p, depot) > 9 && s.every((q) => gap(p, q) > 11)) s.push(p); } const o = s.map((_, i) => i); setStops(s); setOrder(o); setFirst(lengthOf(o, s)); };
  const start = () => {
    r.reset();
    const raw = stops.map((_, i) => i), a = lengthOf(raw, stops);
    setOrder(raw); setFirst(a);
    const nn = nearest(stops);
    const steps: Parameters<typeof r.play>[0] = [
      { node: 0, wait: 300, line: { t: `10 stops loaded in the order they came in: ${a.toFixed(1)} km` } },
      { node: 1, wait: 900, act: () => setOrder(nn), line: { t: `Always nearest next: ${lengthOf(nn, stops).toFixed(1)} km` } },
    ];
    let o = nn;
    for (let k = 0; k < 8; k++) { const n = improve(o, stops); if (!n) break; o = n; const c = n; steps.push({ node: 2, wait: 520, act: () => setOrder(c), line: { t: `Uncrossed two legs: ${lengthOf(n, stops).toFixed(1)} km` } }); }
    const z = lengthOf(o, stops);
    steps.push({ node: 3, wait: 700, line: { t: "No single swap makes it shorter" } }, { node: 4, wait: 700, line: { t: z < a - 0.05 ? `${(a - z).toFixed(1)} km shorter, ${Math.round((1 - z / a) * 100)}% less driving` : "The first order was already the best found", k: "ok" } });
    r.play(steps, "done");
  };
  const pts = [depot, ...order.map((i) => stops[i]), depot];
  return (
    <>
      <Nodes names={jobs[2].nodes} at={r.node} phase={r.phase} />
      <Frame log={<Log log={r.log} phase={r.phase} />} stage={
        <div className="flex h-full flex-col rounded-2xl bg-[#0a1230] p-4 sm:p-5">
          <svg viewBox="0 0 100 66" className="w-full flex-1 rounded-xl bg-[#060b1d]" role="img" aria-label={`Delivery round of ${now.toFixed(1)} kilometres`}>
            {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${(i + 1) * 10} 0V66M0 ${(i + 1) * 7.3}H100`} stroke="#121c42" strokeWidth=".25" />)}
            <polyline points={pts.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke="#2f6bff" strokeWidth=".9" strokeLinejoin="round" /><polyline points={pts.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke="#4fe3ff" strokeWidth=".5" strokeDasharray="1 3.5" strokeLinecap="round" className="[animation:dash-move_2.4s_linear_infinite]" />
            {order.map((s, i) => <g key={s} transform={`translate(${stops[s].x} ${stops[s].y})`}><circle r="2.5" fill="#eaf1ff" /><text textAnchor="middle" y="1.05" className="fill-void font-mono text-[2.9px] font-semibold">{i + 1}</text></g>)}
            <rect x={depot.x - 2.7} y={depot.y - 2.7} width="5.4" height="5.4" rx="1.2" fill="#9a6bff" />
          </svg>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <dl className="flex gap-8 tabular-nums"><div><dt className="text-[0.9375rem] text-fog">As ordered</dt><dd className="font-mono text-[1.35rem]">{first.toFixed(1)} km</dd></div><div><dt className="text-[0.9375rem] text-fog">Now</dt><dd className="font-mono text-[1.35rem] text-cyan">{now.toFixed(1)} km</dd></div></dl>
            <div className="flex gap-2"><button type="button" className="btn btn-line" disabled={r.phase === "run"} onClick={shuffle}>New stops</button><button type="button" className="btn" disabled={r.phase === "run"} onClick={start}>{r.phase === "run" ? "Working" : r.phase === "done" ? "Run again" : "Run this job"}</button></div>
          </div>
        </div>} />
    </>
  );
}

/** Three small jobs a visitor can run. The route planner really computes; the others follow a script with real choices. */
export function Bench() {
  const [job, setJob] = useState<(typeof jobs)[number]["id"]>("invoice");
  return (
    <div className="panel p-3 sm:p-5">
      <div role="group" aria-label="Choose a job" className="grid gap-2 md:grid-cols-3">
        {jobs.map((j) => <button key={j.id} type="button" aria-pressed={job === j.id} onClick={() => setJob(j.id)} className="rounded-2xl border border-transparent p-4 text-left transition-colors hover:bg-[#101a3f] aria-pressed:border-[#3657c9] aria-pressed:bg-[#13204f]"><span className="font-display text-[1.15rem] font-semibold tracking-[-0.02em]">{j.name}</span><span className="block text-fog">{j.text}</span></button>)}
      </div>
      <div className="mt-3 rounded-2xl p-1 sm:p-3">{job === "invoice" ? <Invoice /> : job === "reply" ? <Reply /> : <Route />}</div>
    </div>
  );
}
