"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { gsap } from "gsap";
import { Photo } from "@showcases/shared/photo";
import { buildOf, cabins, money, paints, wheels, type Edition } from "@/data/cars";
import { photos } from "@/data/photos";
import { saveBuild } from "@/lib/build";
import { Swatches } from "./home/film";
import { Stage } from "./stage/stage";
import { stage } from "./stage/state";

const views = [
  { id: "front", name: "Front", cam: { x: -4.9, y: 1.25, z: 5.4, tx: 0, ty: 0.52, tz: 0, fov: 31 }, set: { doors: 0, glass: 1, xray: 0 } },
  { id: "side", name: "Side", cam: { x: -7.4, y: 0.9, z: 0.2, tx: 0, ty: 0.55, tz: 0.2, fov: 32 }, set: { doors: 0, glass: 1, xray: 0 } },
  { id: "rear", name: "Rear", cam: { x: -3.6, y: 1.3, z: -6, tx: 0, ty: 0.6, tz: -0.1, fov: 31 }, set: { doors: 0, glass: 1, xray: 0 } },
  { id: "cabin", name: "Cabin", cam: { x: -0.7, y: 2.7, z: 3.2, tx: 0, ty: 0.75, tz: -0.25, fov: 30 }, set: { doors: 1, glass: 0, xray: 0 } },
  { id: "xray", name: "X-ray", cam: { x: -5.0, y: 2.3, z: 4.7, tx: 0, ty: 0.4, tz: 0, fov: 31 }, set: { doors: 0, glass: 1, xray: 1 } },
];

export function Configurator({ edition: e }: { edition: Edition }) {
  const [s] = useState(() => ({ current: stage({ cam: { ...views[0].cam }, drag: { on: true, held: false, x: 0, v: 0.6 }, shift: { x: 0, y: 0.09 }, studio: 1 }) }));
  const [build, setBuild] = useState(buildOf(e));
  const [view, setView] = useState("front");
  const router = useRouter();
  const look = (id: string) => { const v = views.find((x) => x.id === id); if (!v) return; setView(id); const o = s.current; o.drag.v = 0; gsap.to(o.drag, { x: Math.round(o.drag.x / 6.28319) * 6.28319, duration: 1.3, ease: "power2.inOut", overwrite: true }); gsap.to(o.cam, { ...v.cam, duration: 1.5, ease: "power2.inOut", overwrite: true }); gsap.to(o, { ...v.set, duration: 1.4, ease: "power2.inOut", overwrite: "auto" }); };
  const paint = paints.find((p) => p.id === build.paint) ?? paints[0], wheel = wheels.find((w) => w.id === build.wheel) ?? wheels[0], cabin = cabins.find((c) => c.id === build.cabin) ?? cabins[0];
  const pill = "min-h-11 rounded-[3px] border border-slate px-4 text-silver transition-colors hover:border-steel hover:text-white aria-pressed:border-white aria-pressed:text-white";
  return (
    <section aria-label={`Build your ${e.name}`}>
      <Stage state={s} build={build} wing={e.wing} className="h-[78svh] min-h-[480px] md:h-[calc(100svh-40px)] md:max-h-[1080px]" label={`${e.name} in 3D. Drag or use the arrow keys to turn it.`} still={<div className="grid h-full place-items-center"><Photo photo={photos[e.photo]} alt={`${e.name} from the side`} className="w-full max-w-[1500px] opacity-70" priority /></div>}>
        <header className="wrap pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-2 pt-[104px]"><h1 className="t-page">{e.name}</h1><p className={`t-lead max-w-[32ch] pb-2 transition-opacity duration-500 ${view === "cabin" ? "opacity-0" : ""}`}>{e.line}</p></header>
        <div role="group" aria-label="View" className="absolute inset-x-0 bottom-5 z-10 flex flex-wrap justify-center gap-1 px-4">{views.map((v) => <button key={v.id} type="button" aria-pressed={view === v.id} onClick={() => look(v.id)} className="min-h-11 rounded-[3px] bg-black/45 px-4 text-silver backdrop-blur-sm transition-colors hover:text-white aria-pressed:bg-silver aria-pressed:text-black">{v.name}</button>)}</div>
      </Stage>
      <div className="border-y border-slate bg-coal"><div className="wrap grid gap-x-12 gap-y-8 py-10 md:grid-cols-2 xl:grid-cols-[1.2fr_1fr_1fr_auto]">
        <div><h2 className="text-base font-normal tracking-normal text-steel">Paint</h2><p className="mt-1 text-lg text-white">{paint.name}</p><div className="mt-3 -ml-2"><Swatches value={build.paint} onPick={(id) => setBuild({ ...build, paint: id })} /></div><p className="mt-3 max-w-[34ch] text-steel">{paint.note}</p></div>
        <div><h2 className="text-base font-normal tracking-normal text-steel">Wheels</h2><p className="mt-1 text-lg text-white">{wheel.name}</p><div role="group" aria-label="Wheels" className="mt-3 flex flex-wrap gap-2">{wheels.map((w) => <button key={w.id} type="button" className={pill} aria-pressed={w.id === build.wheel} onClick={() => setBuild({ ...build, wheel: w.id })}>{w.name}</button>)}</div></div>
        <div><h2 className="text-base font-normal tracking-normal text-steel">Cabin</h2><p className="mt-1 text-lg text-white">{cabin.name}</p><div role="group" aria-label="Cabin" className="mt-3 flex flex-wrap gap-2">{cabins.map((c) => <button key={c.id} type="button" className={pill} aria-pressed={c.id === build.cabin} onClick={() => { setBuild({ ...build, cabin: c.id }); look("cabin"); }}>{c.name}</button>)}</div></div>
        <div className="xl:text-right"><h2 className="text-base font-normal tracking-normal text-steel">As shown</h2><p className="num mt-1 text-4xl">{money(e.price)}</p><button type="button" className="btn mt-5" onClick={() => { saveBuild(build); router.push("/contact/"); }}>Reserve this build</button></div>
      </div></div>
    </section>
  );
}
