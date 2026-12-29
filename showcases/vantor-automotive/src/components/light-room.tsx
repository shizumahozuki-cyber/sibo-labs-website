"use client";

import { useState } from "react";
import { gsap } from "gsap";
import { Photo } from "@showcases/shared/photo";
import { buildOf, editions } from "@/data/cars";
import { photos } from "@/data/photos";
import { Swatches } from "./home/film";
import { Stage } from "./stage/stage";
import { stage } from "./stage/state";

/** How surfaces are judged: one lamp in a dark room, moved by hand. */
export function LightRoom() {
  const [s] = useState(() => ({ current: stage({ cam: { x: -5.4, y: 1.5, z: 3.9, tx: 0, ty: 0.55, tz: 0.1, fov: 32 }, studio: 0.26, head: 0, tail: 0, sweep: 0.9, sweepOn: 3, drag: { on: true, held: false, x: 0, v: 0 }, shift: { x: 0, y: 0.02 } }) }));
  const [lamp, setLamp] = useState(37), [paint, setPaint] = useState("silver"), [bright, setBright] = useState(false);
  const move = (v: number) => { setLamp(v); s.current.sweep = 3.4 - (v / 100) * 6.8; };
  return (
    <div>
      <Stage state={s} build={{ ...buildOf(editions[1]), paint }} wing={false} className="h-[74svh] min-h-[460px]" label="Vantor in a dark room under one moving lamp. Drag or use the arrow keys to turn it." still={<Photo photo={photos.sides} alt="Silver Vantor from the side" className="size-full object-contain" />} />
      <div className="wrap grid items-center gap-x-12 gap-y-6 py-8 md:grid-cols-[1.6fr_auto_auto]"><label className="block"><span className="flex justify-between"><span>Move the lamp</span><span className="text-steel">nose to tail</span></span><input type="range" min="0" max="100" value={lamp} onChange={(e) => move(+e.target.value)} className="dial" style={{ "--v": `${lamp}%` } as React.CSSProperties} aria-label="Lamp position from nose to tail" /></label><Swatches value={paint} onPick={setPaint} /><button type="button" className="link" aria-pressed={bright} onClick={() => { const b = !bright; setBright(b); gsap.to(s.current, { studio: b ? 1 : 0.26, sweepOn: b ? 1 : 3, head: b ? 1 : 0, tail: b ? 1 : 0, duration: 1.1 }); }}>{bright ? "Turn the room lights off" : "Turn the room lights on"}</button></div>
    </div>
  );
}
