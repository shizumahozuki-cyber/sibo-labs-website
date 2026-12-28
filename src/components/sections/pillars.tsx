"use client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { BellRing, Check, Database, Inbox, Play, Send } from "lucide-react";
import { pillars } from "@/data/company";
import { cn } from "@/lib/utils";

/** Three small working illustrations, one per brand pillar. */
export function Pillars() {
  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <Build /><Automate /><Grow />
    </div>
  );
}

function Head({ i, dark }: { i: number; dark?: boolean }) {
  return (<div><h3 className="text-[1.75rem] font-extrabold">{pillars[i].name}</h3><p className={cn("mt-2 max-w-[34ch]", dark ? "text-haze" : "text-body")}>{pillars[i].text}</p></div>);
}

const layouts = {
  Website: [[0, 0, 100, 12], [0, 17, 58, 34], [63, 17, 37, 34], [0, 57, 48, 43], [52, 57, 48, 43]],
  App: [[28, 0, 44, 9], [28, 13, 44, 27], [28, 45, 20, 24], [52, 45, 20, 24], [28, 75, 44, 25]],
  Portal: [[0, 0, 20, 100], [25, 0, 75, 16], [25, 22, 35, 32], [65, 22, 35, 32], [25, 60, 75, 40]],
} as const;
const fills = ["bg-navy", "bg-blue", "bg-growth", "bg-[#bcdcff]", "bg-electric"];

function Build() {
  const [kind, setKind] = useState<keyof typeof layouts>("Website");
  const reduce = useReducedMotion();
  return (
    <article data-reveal className="flex flex-col justify-between gap-8 rounded-card bg-[#e6f0fe] p-7 md:p-9 lg:col-span-5 lg:row-span-2">
      <Head i={0} />
      <div>
        <div className="relative aspect-[5/4] rounded-2xl bg-white p-5 shadow-[var(--shadow-card)]">
          <div className="relative h-full w-full" role="img" aria-label={`Illustration: the same building blocks arranged as a ${kind.toLowerCase()}`}>
            {layouts[kind].map(([l, t, w, h], i) => (
              <motion.div key={i} layout={!reduce} transition={{ type: "spring", duration: 0.6, bounce: 0.18, delay: i * 0.03 }} style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%`, borderRadius: 12 }} className={cn("absolute", fills[i])} />
            ))}
          </div>
        </div>
        <div role="group" aria-label="Arrange the blocks as" className="mt-5 flex gap-1.5 rounded-full bg-white/70 p-1.5">
          {(Object.keys(layouts) as (keyof typeof layouts)[]).map((k) => (
            <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className={cn("min-h-11 flex-1 rounded-full text-[0.9375rem] font-bold transition-colors duration-200", kind === k ? "bg-navy text-white" : "text-ink hover:bg-white")}>{k}</button>
          ))}
        </div>
      </div>
    </article>
  );
}

const steps = [{ icon: Inbox, label: "New inquiry" }, { icon: Database, label: "Saved to CRM" }, { icon: BellRing, label: "Team notified" }, { icon: Send, label: "Reply sent" }];

function Automate() {
  const [at, setAt] = useState(-1);
  const running = at >= 0 && at < steps.length;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setAt((v) => v + 1), 620); return () => clearTimeout(t);
  }, [at, running]);
  const done = at >= steps.length;
  return (
    <article data-reveal data-theme="dark" className="night rounded-card p-7 text-white md:p-9 lg:col-span-7" style={{ "--delay": "80ms" } as React.CSSProperties}>
      <div className="flex flex-wrap items-start justify-between gap-5">
        <Head i={1} dark />
        <button type="button" onClick={() => setAt(0)} disabled={running} className="btn btn-primary btn-sm disabled:opacity-100"><Play size={15} fill="currentColor" aria-hidden />{running ? "Running…" : done ? "Run it again" : "Run the workflow"}</button>
      </div>
      <ol className="mt-9 grid grid-cols-4" aria-label="Example workflow">
        {steps.map((s, i) => {
          const on = at > i, now = at === i;
          return (
            <li key={s.label} className="relative grid justify-items-center gap-3 text-center">
              {i > 0 && <span aria-hidden className="absolute top-7 right-1/2 h-0.5 w-full bg-white/15"><span className={cn("block h-full origin-left bg-growth transition-transform duration-500 ease-out", at >= i ? "scale-x-100" : "scale-x-0")} /></span>}
              <span className={cn("relative z-10 grid h-14 w-14 place-items-center rounded-2xl border transition-[background-color,border-color,color,transform] duration-300 ease-out", on ? "border-growth bg-growth text-navy" : now ? "scale-108 border-growth bg-navy-3 text-growth" : "border-white/20 bg-navy-2 text-electric")}>
                {on ? <Check size={22} strokeWidth={2.6} aria-hidden /> : <s.icon size={22} aria-hidden />}
              </span>
              <span className="text-sm leading-tight font-semibold">{s.label}</span>
            </li>
          );
        })}
      </ol>
      <p className="sr-only" aria-live="polite">{done ? "Workflow finished. All four steps ran." : ""}</p>
    </article>
  );
}

const scale = ["One team, one tool that works", "A second branch on the same system", "Online channels feeding one record", "Partners and suppliers connected", "The whole operation in one view"];

function Grow() {
  const [n, setN] = useState(2);
  return (
    <article data-reveal className="grid items-end gap-6 rounded-card bg-[#e9f9e4] p-7 md:grid-cols-[1.1fr_1fr] md:p-9 lg:col-span-7" style={{ "--delay": "160ms" } as React.CSSProperties}>
      <div>
        <Head i={2} />
        <label htmlFor="grow" className="mt-7 block text-[0.9375rem] font-bold">Size of your business</label>
        <input id="grow" type="range" min={1} max={5} value={n} onChange={(e) => setN(+e.target.value)} aria-valuetext={scale[n - 1]} className="range" style={{ "--p": `${(n - 1) * 25}%` } as React.CSSProperties} />
        <div className="relative h-12 overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.p key={n} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }} className="text-[0.9375rem] leading-snug font-semibold text-leaf">{scale[n - 1]}</motion.p>
          </AnimatePresence>
        </div>
      </div>
      <Sprout n={n} />
    </article>
  );
}

const leaf = "M0 0C-6-30 14-62 62-70 62-28 40-2 0 0Z";
function Sprout({ n }: { n: number }) {
  return (
    <svg viewBox="0 0 260 250" aria-hidden="true" className="mx-auto h-56 w-auto md:-mb-9">
      <defs><linearGradient id="lf" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#3cb52b" /><stop offset="1" stopColor="#a4f36a" /></linearGradient></defs>
      <motion.line x1="130" x2="130" y1="236" initial={false} animate={{ y2: 214 - n * 33 }} transition={{ type: "spring", duration: 0.7, bounce: 0.2 }} stroke="#3cb52b" strokeWidth="9" strokeLinecap="round" />
      {[1, 2, 3, 4, 5].map((i) => {
        const y = 214 - i * 33, k = 1.1 - i * 0.07, on = i <= n;
        return [1, -1].map((d) => (
          <g key={`${i}${d}`} transform={`translate(130 ${y + (d > 0 ? 6 : 16)}) scale(${d * k} ${k})`}>
            <motion.g initial={false} animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.4, rotate: on ? 0 : 28 }} transition={{ type: "spring", duration: 0.65, bounce: 0.3, delay: on ? 0.08 : 0 }} style={{ transformBox: "view-box", transformOrigin: "0px 0px" }}>
              <path d={leaf} fill="url(#lf)" /><path d="M4-4C16-28 34-48 54-62" fill="none" stroke="#2c941f" strokeWidth="2" strokeLinecap="round" opacity=".55" />
            </motion.g>
          </g>
        ));
      })}
      <ellipse cx="130" cy="246" rx="86" ry="18" fill="#152238" />
    </svg>
  );
}
