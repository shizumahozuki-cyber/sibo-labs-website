"use client";

import { ArrowRight, Phone } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState, type KeyboardEvent } from "react";
import { clinic, findService } from "@/data/clinic";
import { feelings, lower, upper, type Tooth } from "@/data/teeth";
import { rememberVisit } from "./visit";

const all = [...upper, ...[...lower].reverse()];

/** Point to a tooth, say how it feels, and get the right kind of visit. */
export function ToothMap() {
  const router = useRouter();
  const [tooth, setTooth] = useState<Tooth | null>(null);
  const [hover, setHover] = useState<Tooth | null>(null);
  const [feel, setFeel] = useState<(typeof feelings)[number]["id"] | "">("");
  const svg = useRef<SVGSVGElement>(null);
  const f = feelings.find((x) => x.id === feel);
  const service = f && findService(f.visit);
  const shown = hover ?? tooth;

  const keys = (e: KeyboardEvent) => {
    const i = all.findIndex((t) => t.id === (e.target as Element).getAttribute("data-t"));
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (i < 0) return;
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setTooth(all[i]); }
    if (!d) return;
    e.preventDefault();
    const n = all[(i + d + all.length) % all.length];
    setTooth(n);
    svg.current?.querySelector<SVGGElement>(`[data-t="${n.id}"]`)?.focus();
  };
  const draw = (t: Tooth) => {
    const on = tooth?.id === t.id;
    return (
      <g key={t.id} data-t={t.id} role="radio" aria-checked={on} aria-label={`${t.name}, number ${t.id}`} tabIndex={on || (!tooth && t.id === "11") ? 0 : -1} onClick={() => setTooth(t)} onPointerEnter={() => setHover(t)} onPointerLeave={() => setHover(null)} transform={`translate(${t.x} ${t.y}) rotate(${t.r})`} className="group cursor-pointer outline-none">
        <rect x={-t.w / 2} y={-t.h / 2} width={t.w} height={t.h} rx={t.kind === "molar" ? 10 : t.kind === "premolar" ? 11 : 8} strokeWidth="1.8" className={`transition-colors duration-150 group-focus-visible:stroke-[4] ${on ? "fill-blue stroke-blue" : "fill-white stroke-[#93a9c4] group-hover:fill-[#cfe2f8] group-hover:stroke-blue group-focus-visible:stroke-blue"}`} />
        {t.kind === "molar" && <path d={`M${-t.w * 0.26} 0h${t.w * 0.52}M0 ${-t.h * 0.26}v${t.h * 0.52}`} fill="none" strokeWidth="1.8" strokeLinecap="round" className={on ? "stroke-white/70" : "stroke-[#b9c9dc]"} />}
        {t.kind === "premolar" && <path d={`M${-t.w * 0.2} 0h${t.w * 0.4}`} fill="none" strokeWidth="1.8" strokeLinecap="round" className={on ? "stroke-white/70" : "stroke-[#b9c9dc]"} />}
      </g>
    );
  };
  return (
    <div className="grid items-center gap-10 rounded-[28px] bg-sky p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16 lg:p-14">
      <div className="mx-auto w-full max-w-[400px]">
        <svg ref={svg} viewBox="0 0 320 424" className="w-full" role="radiogroup" aria-label="Choose a tooth" onKeyDown={keys}>
          <path d="M42 194C36 92 86 40 160 40s124 52 118 154c-24 12-44 4-46-12 0-58-26-92-72-92s-72 34-72 92c-2 16-22 24-46 12Z" fill="#f3b3ae" />
          <path d="M48 230c-4 100 46 148 112 148s116-48 112-148c-22-12-42-4-44 12 0 54-26 84-68 84s-68-30-68-84c-2-16-22-24-44-12Z" fill="#f3b3ae" />
          <g transform="translate(160 200)">{upper.map(draw)}</g>
          <g transform="translate(160 224)">{[...lower].reverse().map(draw)}</g>
          <text x="160" y="190" textAnchor="middle" className="fill-navy text-[15px] font-semibold">{shown ? shown.name.charAt(0).toUpperCase() + shown.name.slice(1) : "Tap a tooth"}</text>
          <text x="160" y="238" textAnchor="middle" className="fill-slate text-[13px]">{shown ? `Dentists call it number ${shown.id}` : "or skip to the list"}</text>
        </svg>
        <p className="mt-2 flex justify-between text-[0.9375rem] text-slate"><span>Your right</span><span>Your left</span></p>
      </div>
      <div className="min-w-0">
        <h2 id="where" className="h-sec">Where does it bother you?</h2>
        <p className="mt-3 text-slate">Point to the tooth, then tell us how it feels. We will suggest the right kind of visit.</p>
        <fieldset className="mt-7"><legend className="sr-only">How does it feel?</legend>
          <div className="grid gap-2.5 sm:grid-cols-2">{feelings.map((x) => <label key={x.id} className="pick leading-snug font-medium"><input type="radio" name="feel" value={x.id} checked={feel === x.id} onChange={() => setFeel(x.id)} className="sr-only" />{x.label}</label>)}</div>
        </fieldset>
        <div aria-live="polite" className="mt-6 min-h-[196px]">
          {f ? (
            <div key={f.id} className="rise-in rounded-card bg-white p-6">
              <p className="text-[1.2rem] font-semibold">{f.visit === "urgent" ? "Please call us today" : service?.name}</p>
              <p className="mt-1 text-slate">{tooth ? `For your ${tooth.name}. ` : ""}{f.length}.</p>
              <p className="mt-3">{f.say}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                {f.visit === "urgent" && <span className="inline-flex items-center gap-2 text-[1.2rem] font-semibold"><Phone className="size-5 text-blue" aria-hidden="true" />{clinic.phone}</span>}
                <button type="button" className="btn" onClick={() => { rememberVisit({ service: f.visit, tooth: tooth?.name, feeling: f.label }); router.push("/appointment/"); }}>Request this visit <ArrowRight className="size-5" aria-hidden="true" /></button>
              </div>
            </div>
          ) : <p className="rounded-card border-2 border-dashed border-[#b3c9e2] p-6 text-slate">Your suggested visit appears here. It is a guide for booking, not a diagnosis.</p>}
        </div>
      </div>
    </div>
  );
}
