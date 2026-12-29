"use client";

import { useState } from "react";
import { gsap } from "gsap";
import { Photo } from "@showcases/shared/photo";
import { buildOf, editions } from "@/data/cars";
import { photos } from "@/data/photos";
import { Stage } from "./stage/stage";
import { stage } from "./stage/state";

const parts = [
  { id: "whole", name: "Whole car", title: "Look straight through it", text: "Three motors, one battery, very little else. Turn the car and choose a part.", cam: { x: -5.2, y: 2.2, z: 4.9, tx: 0, ty: 0.42, tz: 0, fov: 33 } },
  { id: "battery", name: "Battery", title: "98 kWh, 7.5 cm thin", text: "Thirty-two modules in one layer. The case is also the floor, which saves 60 kilograms of car that does nothing else.", cam: { x: -2.6, y: 2.9, z: 2.0, tx: 0, ty: 0.12, tz: 0.1, fov: 31 } },
  { id: "rear", name: "Rear motors", title: "One for each wheel", text: "The rear wheels are not connected to each other. In a corner the outer one pushes, the inner one waits, and the car turns.", cam: { x: -2.6, y: 1.5, z: -4.0, tx: 0, ty: 0.36, tz: -1.1, fov: 28 } },
  { id: "front", name: "Front motor", title: "Asleep until needed", text: "On a calm road it lets go completely. It wakes in eight milliseconds, long before you notice you needed it.", cam: { x: -2.7, y: 1.3, z: 4.2, tx: 0, ty: 0.36, tz: 1.35, fov: 28 } },
];

export function PowerView() {
  const [s] = useState(() => ({ current: stage({ cam: { ...parts[0].cam }, xray: 1, lift: 0.15, studio: 0.55, head: 0.3, tail: 0.4, drag: { on: true, held: false, x: 0, v: 0.5 }, idle: 0.1, shift: { x: 0.12, y: 0.01 } }) }));
  const [on, setOn] = useState(0); const p = parts[on];
  const go = (i: number) => { setOn(i); const o = s.current; o.idle = i ? 0 : 0.1; o.drag.v = 0; if (i) gsap.to(o.drag, { x: Math.round(o.drag.x / 6.28319) * 6.28319, duration: 1.2, ease: "power2.inOut", overwrite: true }); gsap.to(o.cam, { ...parts[i].cam, duration: 1.6, ease: "power2.inOut", overwrite: true }); };
  return (
    <section aria-labelledby="tech-title">
      <Stage state={s} build={buildOf(editions[1])} wing={false} className="h-svh min-h-[600px]" label="Vantor ONE S shown as an x-ray, with battery and motors. Drag or use the arrow keys to turn it." still={<Photo photo={photos.top} alt="Vantor seen from above" className="size-full object-contain opacity-60" priority />}>
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(0_0_0/.88),rgb(0_0_0/.5)_30%,transparent_56%)] upright:bg-[linear-gradient(0deg,rgb(0_0_0/.9),transparent_60%)]" />
        <div className="wrap pointer-events-none absolute inset-0 flex flex-col justify-end pb-10 wide:justify-center wide:pb-0">
          <div key={on} className="rise"><h1 id="tech-title" className="t-page max-w-[9ch] max-md:text-[2.5rem]">{p.title}</h1><p className="t-lead mt-5 max-w-[36ch]">{p.text}</p></div>
          <div role="group" aria-label="Part" className="pointer-events-auto mt-8 flex flex-wrap gap-2">{parts.map((x, i) => <button key={x.id} type="button" aria-pressed={i === on} onClick={() => go(i)} className="min-h-11 rounded-[3px] border border-white/25 px-4 text-silver transition-colors hover:border-white hover:text-white aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-black">{x.name}</button>)}</div>
        </div>
      </Stage>
    </section>
  );
}
