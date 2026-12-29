"use client";

import Link from "next/link";
import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Photo } from "@showcases/shared/photo";
import { photos } from "@/data/photos";
import { hours } from "@/data/resort";

const STOPS = [0, 0.5, 1];
/** Minutes after midnight for a position of the sun: 6:10 at dawn, 18:42 at dusk, 22:30 at night. */
const minutes = (t: number) => Math.round(t < 0.5 ? 370 + 752 * (t / 0.5) : 1122 + 228 * ((t - 0.5) / 0.5));
const clock = (t: number) => `${Math.floor(minutes(t) / 60)}:${String(minutes(t) % 60).padStart(2, "0")}`;
/** What the house is doing at that hour. Dawn, dusk and night keep the lines from the data file. */
const caption = (t: number) => { const m = minutes(t); return m < 420 ? hours[0].line : m < 660 ? "Breakfast comes when you do." : m < 1050 ? "Shade, salt and nothing planned." : m < 1230 ? hours[1].line : hours[2].line; };
/** Point on the sun's arc for t in 0..1, in the 320 x 74 drawing. */
const arc = (t: number) => { const a = Math.PI * (1 - t); return [160 + 150 * Math.cos(a), 68 - 58 * Math.sin(a)]; };

/** One terrace, one camera, three hours. The visitor moves the sun and the light follows. */
export function HourHero() {
  const [t, setT] = useState(0.5);
  const raf = useRef(0);
  const now = useRef(0.5);
  const track = useRef<SVGSVGElement>(null);

  const put = useCallback((v: number) => { now.current = Math.min(1, Math.max(0, v)); setT(now.current); }, []);
  const glide = useCallback((to: number) => {
    cancelAnimationFrame(raf.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return put(to);
    const from = now.current, start = performance.now(), ms = 900 + Math.abs(to - from) * 2200;
    const step = (n: number) => {
      const k = Math.min(1, (n - start) / ms), e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      put(from + (to - from) * e);
      if (k < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }, [put]);

  const drag = (e: PointerEvent<SVGSVGElement>) => {
    if (e.type === "pointerdown") { cancelAnimationFrame(raf.current); e.currentTarget.setPointerCapture(e.pointerId); }
    else if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const r = track.current!.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 320;
    put(1 - Math.acos(Math.min(1, Math.max(-1, (x - 160) / 150))) / Math.PI);
  };
  const keys = (e: KeyboardEvent) => {
    const d = { ArrowRight: 0.05, ArrowUp: 0.05, ArrowLeft: -0.05, ArrowDown: -0.05, Home: -1, End: 1 }[e.key];
    if (d === undefined) return;
    e.preventDefault(); cancelAnimationFrame(raf.current); put(now.current + d);
  };

  const near = STOPS.reduce((b, s, i) => (Math.abs(s - t) < Math.abs(STOPS[b] - t) ? i : b), 0);
  const show = [1, t < 0.5 ? t * 2 : 1, t < 0.5 ? 0 : (t - 0.5) * 2];   // stacked: dawn under dusk under night
  const [sx, sy] = arc(t);
  const night = Math.max(0, (t - 0.62) / 0.38);

  return (
    <section className="relative flex min-h-[640px] flex-col justify-end overflow-hidden bg-night md:h-[calc(100svh-41px)] md:max-h-[1080px] md:min-h-[540px]" aria-label="Maison Soléne">
      <div className="lens absolute inset-x-0 top-0 h-[60%] after:absolute after:inset-x-0 after:bottom-0 after:h-3/5 after:bg-[linear-gradient(0deg,var(--color-night),transparent)] md:h-full md:after:hidden">
        {hours.map((h, i) => (
          <Photo key={h.id} photo={photos[h.id]} alt={i === near ? h.alt : ""} priority={h.id === "dusk"} className="absolute inset-0 size-full object-cover object-[76%_50%]" style={{ opacity: show[i] }} />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgb(13_11_9/0.92),rgb(13_11_9/0.18)_44%,rgb(13_11_9/0.05)_62%,rgb(13_11_9/0.62))] lg:bg-[linear-gradient(0deg,rgb(13_11_9/0.72),transparent_40%,transparent_66%,rgb(13_11_9/0.6)),radial-gradient(46%_58%_at_92%_92%,rgb(13_11_9/0.72),transparent),linear-gradient(90deg,rgb(13_11_9/0.66),rgb(13_11_9/0.12)_52%,transparent)]" />

      <div className="wrap relative z-10 pt-44 pb-10 md:pt-28 md:pb-[clamp(20px,6svh,56px)]">
        <h1 className="d-hero max-w-[9ch] text-champagne"><span className="line-up">An exclusive</span> <span className="line-up [animation-delay:.22s]">escape awaits</span></h1>
        <p className="appear mt-[clamp(12px,3svh,24px)] max-w-[34ch] text-[1.25rem] leading-relaxed [animation-delay:.7s]">Twenty-eight private villas and suites on a cape that only our boat can reach.</p>
        <div className="mt-10 flex flex-wrap items-end md:mt-[clamp(8px,4.4svh,40px)] justify-between gap-x-16 gap-y-10">
          <div className="appear flex flex-wrap items-center gap-x-8 gap-y-4 [animation-delay:.9s]">
            <Link href="/resort/" className="btn">Discover the resort</Link>
            <Link href="/reservations/" className="gold-link py-2">Request a stay</Link>
          </div>

          <div className="w-full max-w-[340px] sm:w-[340px] lg:-mt-20">
            <div className="mb-1 flex items-baseline justify-between"><span aria-live="polite" className="i-lg text-[1.35rem]! leading-tight!">{caption(t)}</span><span className="ml-4 text-[1.3rem] font-light text-champagne tabular-nums" aria-hidden="true">{clock(t)}</span></div>
            <svg ref={track} viewBox="0 0 320 78" className="w-full cursor-grab touch-none overflow-visible text-champagne active:cursor-grabbing" role="slider" tabIndex={0} aria-label="Hour of the day" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(t * 100)} aria-valuetext={`${hours[near].name}, ${clock(t)}`} onKeyDown={keys} onPointerDown={drag} onPointerMove={drag}>
              <rect x="0" y="0" width="320" height="78" fill="transparent" />
              <path d="M10 68A150 58 0 0 1 310 68" fill="none" stroke="currentColor" strokeOpacity=".5" strokeDasharray="1 6" strokeLinecap="round" strokeWidth="1.6" />
              <path d="M0 68h320" stroke="currentColor" strokeOpacity=".32" />
              {STOPS.map((s) => <circle key={s} cx={arc(s)[0]} cy={arc(s)[1]} r="2.6" fill="currentColor" />)}
              <circle cx={sx} cy={sy} r="21" fill="currentColor" opacity=".16" />
              <circle cx={sx} cy={sy} r="9.5" fill="#f7e6c1" />
              <circle cx={sx + 6} cy={sy - 3.5} r="9" fill="#15151c" opacity={night} />
            </svg>
            <div className="mt-1 grid grid-cols-3" role="group" aria-label="Jump to an hour">
              {hours.map((h, i) => <button key={h.id} type="button" aria-pressed={near === i} onClick={() => glide(STOPS[i])} className={`min-h-11 transition-colors duration-500 ${i === 0 ? "text-left" : i === 2 ? "text-right" : ""} ${near === i ? "text-champagne" : "text-ivory/70 hover:text-ivory"}`}>{h.name}</button>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
