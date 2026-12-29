"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { buildOf, editions, paints } from "@/data/cars";
import { chapters } from "@/data/film";
import { Emblem } from "../logo";
import { Stage } from "../stage/stage";
import { stage, type Stage as State } from "../stage/state";
import { Stills } from "./stills";

/** Chapter positions on the timeline: [words in, words out]. One unit is about 90% of a screen of scrolling. */
const at = { hero: [0, 0.32], show: [0.95, 2.1], line: [2.75, 3.6], seat: [4.05, 4.95], power: [5.45, 6.5], motion: [7.05, 8.05], rear: [8.75, 9.55] } as const;
const END = 10;

/** Camera and car, keyed to the same clock. Each row: time, then what should be true at that moment. */
type Key = [number, Partial<State["cam"]>, Partial<Omit<State, "cam" | "shift" | "drag" | "gain">>?, Partial<State["shift"]>?];
const keys: Key[] = [
  [0, { x: -4.35, y: 0.78, z: 6.5, tx: 0.75, ty: 0.78, tz: 0, fov: 33 }, { hall: 1, studio: 0, head: 1, tail: 1, draw: 1 }, { x: 0.17, y: 0.13 }],
  [0.5, { x: -4.7, y: 0.95, z: 5.7, tx: 0.3, ty: 0.7, fov: 31 }, { hall: 0, studio: 0 }, { x: 0.07, y: 0.05 }],
  [0.98, { x: -5.0, y: 1.3, z: 5.3, tx: 0, ty: 0.55, tz: 0.1, fov: 30 }, { studio: 1 }, { x: 0.06, y: 0.01 }],
  [2.1, { x: -5.0, y: 1.3, z: 5.3, tx: 0, ty: 0.55, tz: 0.1, fov: 30 }, { head: 1 }, { x: 0.06, y: 0.01 }],
  [2.45, { x: 1.4, y: 1.0, z: 7.4, tx: 0, ty: 0.6, tz: 0, fov: 29 }, {}, { x: 0, y: 0 }],
  [2.8, { x: 5.2, y: 0.86, z: 3.7, tx: 0, ty: 0.64, tz: 1.25, fov: 24 }, {}, { x: 0.16, y: 0.02 }],
  [3.65, { x: 5.2, y: 1.05, z: -2.9, tx: 0, ty: 0.72, tz: -0.65, fov: 27 }, { doors: 0, head: 0.6, glass: 1 }, { x: 0.17, y: 0.02 }],
  [4.15, { x: 1.5, y: 2.5, z: 4.9, tx: 0, ty: 0.82, tz: 0, fov: 31 }, { doors: 1, glass: 0 }, { x: 0.15, y: -0.08 }],
  [4.95, { x: 0.5, y: 3.05, z: 3.5, tx: 0, ty: 0.78, tz: -0.2, fov: 31 }, { doors: 1, glass: 0, head: 0.6, studio: 1 }, { x: 0.15, y: -0.05 }],
  [5.5, { x: -4.5, y: 2.6, z: 4.4, tx: 0, ty: 0.42, tz: 0, fov: 34 }, { doors: 0, glass: 1, xray: 1, head: 0.35, studio: 0.55 }, { x: 0.14, y: 0 }],
  [6.5, { x: -5.4, y: 1.75, z: -2.6, tx: 0, ty: 0.42, tz: -0.1, fov: 34 }, { xray: 1, studio: 0.55, tail: 0.4 }, { x: 0.13, y: 0 }],
  [7.0, { x: -3.1, y: 0.5, z: 5.3, tx: 0.35, ty: 0.62, tz: 0, fov: 38 }, { xray: 0, speed: 0.85, head: 1, studio: 0.55, tail: 1 }, { x: 0.12, y: 0.06 }],
  [8.05, { x: -2.0, y: 0.38, z: 5.6, tx: 0.45, ty: 0.6, tz: 0, fov: 42 }, { speed: 1, draw: 1 }, { x: 0.12, y: 0.08 }],
  // around the left side, never through the car
  [8.3, { x: -5.7, y: 0.75, z: 0.9, tx: 0, ty: 0.62, tz: 0, fov: 34 }, { speed: 0.25, studio: 0.5 }, { x: 0.06, y: 0.02 }],
  [8.55, { x: -4.3, y: 0.95, z: -4.3, tx: 0, ty: 0.62, tz: -0.4, fov: 32 }, { speed: 0, draw: 0, studio: 0.45 }, { x: 0.1, y: 0 }],
  [9.15, { x: -1.9, y: 1.02, z: -6.1, tx: 0, ty: 0.66, tz: -0.5, fov: 31 }, { draw: 1, studio: 0.85 }, { x: 0.15, y: 0.02 }],
  [END, { x: -0.5, y: 1.1, z: -7.4, tx: 0, ty: 0.7, tz: -0.5, fov: 31 }, { studio: 0, env: 0, draw: 1 }, { x: 0, y: 0 }],
];

export function Film() {
  const root = useRef<HTMLDivElement>(null);
  const [s] = useState(() => ({ current: stage({ hall: 1, studio: 0, lift: 0.15, gain: { hall: 0, head: 0 }, cam: { x: -4.35, y: 0.78, z: 6.5, tx: 0.75, ty: 0.78, tz: 0, fov: 33 }, shift: { x: 0.17, y: 0.13 } }) }));
  const [n, setN] = useState(0);
  const [build, setBuild] = useState(buildOf(editions[0]));
  const [mode, setMode] = useState<"load" | "live" | "still">("load");
  const [doors, setDoors] = useState(false);
  const [slow, setSlow] = useState(false);
  const bar = useRef<HTMLSpanElement>(null), pct = useRef<HTMLSpanElement>(null), clock = useRef<HTMLSpanElement>(null), secs = useRef<HTMLSpanElement>(null);
  const zero = useRef(editions[0].zero);
  const e = editions[n];

  const progress = useCallback((v: number) => { if (bar.current) bar.current.style.transform = `scaleX(${v})`; if (pct.current) pct.current.textContent = `${Math.round(v * 100)}%`; }, []);
  const ready = useCallback(() => setMode((m) => (m === "still" ? m : "live")), []);
  const fail = useCallback(() => setMode("still"), []);
  const drag = useCallback(() => setSlow(true), []);
  const choose = (i: number) => {
    const k = (i + editions.length) % editions.length; setN(k); setBuild(buildOf(editions[k])); zero.current = editions[k].zero;
    gsap.fromTo(s.current, { sweep: 3.4, sweepOn: 1 }, { sweep: -3.4, duration: 1.3, ease: "power2.inOut", overwrite: "auto" }); gsap.to(s.current, { sweepOn: 0, duration: 0.3, delay: 1.2 });
  };

  useEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) { const id = requestAnimationFrame(() => setMode("still")); return () => cancelAnimationFrame(id); } }, []);

  // Opening: a bar of light runs over the car in the dark, the lamps flicker on, the pavilion comes up
  useEffect(() => {
    if (mode !== "live") return; const o = s.current;
    gsap.ticker.lagSmoothing(0); // on a slow device the opening keeps its real length instead of crawling
    const tl = gsap.timeline();
    tl.set(o, { sweep: 3.6, sweepOn: 2.4 }).to(o, { sweep: -3.4, duration: 2.5, ease: "power1.inOut" }, 0.15)
      .to(o.gain, { head: 0.8, duration: 0.05 }, 1.65).to(o.gain, { head: 0.1, duration: 0.09 }, 1.72).to(o.gain, { head: 1, duration: 0.35, ease: "power2.out" }, 1.95)
      .to(o.gain, { hall: 1, duration: 1.9, ease: "power2.inOut" }, 2.0).to(o, { sweepOn: 0, duration: 0.7 }, 2.2);
    return () => { tl.kill(); };
  }, [mode, s]);

  // The film itself
  useEffect(() => {
    if (mode !== "live" || !root.current) return; gsap.registerPlugin(ScrollTrigger); const o = s.current;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "sine.inOut" }, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.7 }, onUpdate() {
        const t = tl.time(); o.drag.on = t > 0.85 && t < 2.2; o.idle = o.drag.on ? 0.16 : 0;
        const k = Math.min(1, Math.max(0, (t - 7.0) / 0.95)); if (clock.current) clock.current.textContent = String(Math.round(100 * (1 - (1 - k) ** 1.45))); if (secs.current) secs.current.textContent = (k * zero.current).toFixed(1);
      } });
      for (let i = 1; i < keys.length; i++) { const [t0] = keys[i - 1], [t, cam, rest, shift] = keys[i], d = t - t0; tl.to(o.cam, { ...cam, duration: d }, t0); if (rest && Object.keys(rest).length) tl.to(o, { ...rest, duration: d }, t0); if (shift) tl.to(o.shift, { ...shift, duration: d }, t0); }
      (Object.keys(at) as (keyof typeof at)[]).forEach((id) => { const el = root.current?.querySelector(`[data-cap="${id}"]`); if (!el) return; const [a, b] = at[id]; if (id !== "hero") tl.fromTo(el, { autoAlpha: 0, y: 46 }, { autoAlpha: 1, y: 0, duration: 0.24, ease: "power2.out" }, a - 0.12); tl.to(el, { autoAlpha: 0, y: -46, duration: 0.2, ease: "power2.in" }, b); });
      const side = root.current?.querySelector("[data-side]"); if (side) tl.to(side, { opacity: 1, duration: 0.3 }, 2.5).to(side, { opacity: 0.35, duration: 0.3 }, 5.2).to(side, { opacity: 0.7, duration: 0.3 }, 6.7);
      const rail = root.current?.querySelector("[data-rail]"); if (rail) tl.fromTo(rail, { scaleY: 0 }, { scaleY: 1, duration: END, ease: "none" }, 0);
      tl.set({}, {}, END);
    }, root);
    return () => ctx.revert();
  }, [mode, s]);

  const jump = (id: keyof typeof at) => { const el = root.current; if (!el) return; const top = el.getBoundingClientRect().top + scrollY; scrollTo({ top: top + (el.offsetHeight - innerHeight) * ((at[id][0] + 0.18) / END), behavior: "smooth" }); };
  if (mode === "still") return <Stills />;
  const cap = "pointer-events-none absolute inset-x-0 bottom-0 z-10";

  return (
    <div ref={root} className="relative h-[920vh]">
      <section aria-label="Vantor in motion" className="sticky top-0 h-svh min-h-[560px]">
        <Stage state={s} build={build} wing={e.wing} className="h-full" onReady={ready} onFail={fail} onSlow={drag} onProgress={progress} label={`${e.name} in 3D. Scroll to move the camera; in the showcase chapter, drag or use the arrow keys to turn the car.`}
          still={<div className="grid h-full place-content-center justify-items-center gap-7"><Emblem className="fade h-14 w-auto text-silver" /><span className="block h-px w-64 bg-slate"><span ref={bar} className="block h-px origin-left bg-white transition-transform duration-200" style={{ transform: "scaleX(0)" }} /></span><p role="status" className="text-steel">Bringing the car round <span ref={pct} className="tabular-nums">0%</span></p></div>}>
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/.55),transparent_22%,transparent_52%,rgb(0_0_0/.72))]" />
          <div data-side className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(0_0_0/.86),rgb(0_0_0/.55)_24%,transparent_48%)] opacity-0 upright:hidden" />
        </Stage>

        {/* The words are in the page from the start, for search engines and screen readers */}
        {mode === "load" && <div className="sr-only"><h1>Drive the Future</h1><p>Next-generation electric performance in a stunning new form.</p>{chapters.map((c) => <section key={c.id}><h2>{c.title}</h2><p>{c.text}</p></section>)}</div>}

        {mode === "live" && (
          <>
            <div data-cap="hero" className={cap}>
              <div className="wrap pb-[clamp(28px,5.5vh,64px)]">
                <h1 className="t-hero max-w-[9ch]"><span className="rise block" style={{ animationDelay: "2.1s" }}>Drive</span><span className="rise block" style={{ animationDelay: "2.25s" }}>the Future</span></h1>
                <p className="t-lead rise mt-5 max-w-[34ch]" style={{ animationDelay: "2.5s" }}>Next-generation electric performance in a stunning new form.</p>
                <div className="rise mt-7 flex flex-wrap items-center gap-3" style={{ animationDelay: "2.7s" }}><Link href="/vehicles/" className="btn pointer-events-auto">Explore models</Link><Link href="/contact/" className="btn btn-line pointer-events-auto">Reserve yours</Link></div>
                <div className="rise mt-[clamp(28px,6vh,64px)] flex items-center justify-between gap-6 border-t border-white/15 pt-4" style={{ animationDelay: "2.9s" }}>
                  <div className="pointer-events-auto flex items-center gap-2"><Arrow back onClick={() => choose(n - 1)} label="Previous model" /><Arrow onClick={() => choose(n + 1)} label="Next model" /><p aria-live="polite" className="ml-3"><span className="text-white">{e.name}</span><span className="ml-3 text-steel tabular-nums">{n + 1} of {editions.length}</span></p></div>
                  <p className="hidden items-center gap-4 sm:flex">Scroll to explore<span className="relative block h-9 w-px overflow-hidden bg-white/20"><span className="drip absolute inset-x-0 top-0 block h-4 bg-white" /></span></p>
                </div>
              </div>
            </div>

            <div data-cap="show" className={`${cap} invisible`}>
              <div className="wrap grid items-end gap-x-10 gap-y-6 pb-[clamp(24px,5vh,56px)] md:grid-cols-[1fr_1.15fr]">
                <div><h2 className="t-big max-w-[12ch]">Innovation in motion</h2><p className="t-lead mt-3 max-w-[38ch]">A new era of electric performance. <span className="hidden md:inline">Drag the car to turn it.</span><span className="md:hidden">Swipe the car to turn it.</span></p>
                  <dl className="mt-6 flex gap-x-8 gap-y-3 md:gap-x-12">{[[`${e.range}`, "km range"], [e.zero.toFixed(1), "s to 100 km/h"], [`${e.kw}`, "kW"]].map(([v, l]) => <div key={l} className="flex flex-col-reverse"><dt className="text-[0.98rem] text-steel">{l}</dt><dd key={v} className="num fade text-[clamp(1.9rem,3.4vw,3.4rem)] leading-none">{v}</dd></div>)}</dl>
                </div>
                <div className="pointer-events-auto md:justify-self-end">
                  <div className="flex gap-1 border-b border-white/15" role="group" aria-label="Model">{editions.map((x, i) => <button key={x.slug} type="button" aria-pressed={i === n} onClick={() => choose(i)} className="relative min-h-12 px-4 text-steel transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:scale-x-0 after:bg-ice after:transition-transform hover:text-white aria-pressed:text-white aria-pressed:after:scale-x-100">{x.short}</button>)}</div>
                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3"><Swatches value={build.paint} onPick={(id) => setBuild((b) => ({ ...b, paint: id }))} /><button type="button" aria-pressed={doors} onClick={() => { const v = !doors; setDoors(v); gsap.to(s.current, { doors: v ? 1 : 0, duration: 1.4, ease: "power2.inOut" }); }} className="link">{doors ? "Close the doors" : "Open the doors"}</button><Link href={`/vehicles/${e.slug}/`} className="link">Build this one</Link></div>
                </div>
              </div>
            </div>

            {chapters.map((c) => (
              <div key={c.id} data-cap={c.id} className="pointer-events-none invisible absolute inset-0 z-10"><div className="wrap flex h-full flex-col justify-end pb-[clamp(40px,11vh,120px)] wide:justify-center wide:pb-0">
                {c.id === "motion" && <p className="mb-6 flex items-end gap-5"><span ref={clock} className="num text-[clamp(6rem,17vw,19rem)] leading-[0.78]">0</span><span className="pb-1 text-lg leading-snug">km/h<br /><span ref={secs} className="text-white tabular-nums">0.0</span> s</span></p>}
                <h2 className="t-big max-w-[11ch]">{c.title}</h2><p className="t-lead mt-5 max-w-[34ch]">{c.text}</p>
                {c.id === "power" && <dl className="mt-8 flex gap-10">{[[`${e.battery}`, "kWh"], ["32", "modules"], [`${e.motors}`, "motors"]].map(([v, l]) => <div key={l} className="flex flex-col-reverse"><dt className="text-steel">{l}</dt><dd className="num text-[clamp(2.2rem,4vw,4rem)] leading-none">{v}</dd></div>)}</dl>}
              </div></div>
            ))}

            {slow && <div role="status" className="rise absolute inset-x-0 top-[132px] z-30 mx-auto flex w-fit max-w-[92vw] flex-wrap md:right-[clamp(20px,4.2vw,72px)] md:left-auto md:top-[104px] md:mx-0 items-center gap-x-5 rounded-[3px] bg-graphite px-5 py-1.5"><p>This runs slowly on your device.</p><button type="button" className="link !min-h-9" onClick={() => { scrollTo({ top: 0 }); setMode("still"); }}>Show pictures instead</button><button type="button" className="min-h-11 text-steel hover:text-white" onClick={() => setSlow(false)}>Keep 3D</button></div>}
            <nav aria-label="Chapters" className="group/rail absolute top-1/2 right-[clamp(10px,1.6vw,28px)] z-20 hidden -translate-y-1/2 md:block"><ul className="relative grid pr-3 text-right"><li aria-hidden="true" className="absolute top-3 right-0 bottom-3 w-px bg-white/15"><span data-rail className="block h-full origin-top scale-y-0 bg-white" /></li>{([["hero", "Opening"], ["show", "Showcase"], ...chapters.map((c) => [c.id, c.name])] as [keyof typeof at, string][]).map(([id, name]) => <li key={id}><button type="button" onClick={() => jump(id)} className="flex min-h-9 w-full items-center justify-end gap-3 text-[0.95rem] text-white"><span className="rounded-[2px] bg-black/70 px-2 opacity-0 transition-opacity duration-300 group-hover/rail:opacity-100 group-has-[:focus-visible]/rail:opacity-100">{name}</span><span className="block h-px w-3 bg-white/60" /></button></li>)}</ul></nav>
          </>
        )}
      </section>
    </div>
  );
}

export function Swatches({ value, onPick }: { value: string; onPick: (id: string) => void }) {
  return <div role="group" aria-label="Paint" className="flex gap-2">{paints.map((p) => <button key={p.id} type="button" title={p.name} aria-pressed={p.id === value} onClick={() => onPick(p.id)} className="grid size-11 place-items-center rounded-full border border-transparent transition-colors hover:border-white/40 aria-pressed:border-white"><span className="size-7 rounded-full" style={{ background: `radial-gradient(circle at 34% 28%, ${p.flake}, ${p.base} 62%)` }} /><span className="sr-only">{p.name}</span></button>)}</div>;
}
function Arrow({ back, onClick, label }: { back?: boolean; onClick: () => void; label: string }) {
  return <button type="button" onClick={onClick} aria-label={label} className="grid size-12 place-items-center rounded-[3px] border border-white/25 text-white transition-colors hover:border-white hover:bg-white hover:text-black"><svg viewBox="0 0 24 24" className={`size-5 ${back ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg></button>;
}
