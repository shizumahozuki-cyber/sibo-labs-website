import type { Metadata } from "next";
import { Bands } from "@/components/bands";
import { Talk } from "@/components/talk";

export const metadata: Metadata = { title: "Services", description: "Names, faces, things, noise and screens. What Playform Studio does and how a project runs." };
const steps = [
  { t: "Talk", w: "One week", d: "We visit you, watch people use your thing, and write one page about what is really going on.", c: "#b9ff2c", r: "50%" },
  { t: "Mess", w: "Two to three weeks", d: "Sketches, models, noises. You see all of it, including the parts we are embarrassed about.", c: "#ff5cab", r: "0" },
  { t: "Make", w: "Four weeks and up", d: "One direction, built properly, tested on people who owe us nothing.", c: "#ffc81f", r: "0 100% 0 0" },
  { t: "Let go", w: "One day", d: "You get the files, the rules on one page, and a phone number that is answered.", c: "#ff5a1f", r: "50% 50% 0 0" },
];

export default function Services() {
  return (
    <>
      <header className="wrap pt-40 pb-24 md:pt-52 md:pb-36"><h1 className="mega">Names, faces, <span className="brush inline-block -rotate-2 text-[1.12em] tracking-[-0.02em] text-pink">things,</span> noise and screens</h1></header>
      <Bands level={2} />
      <section aria-labelledby="how" className="bg-ink pt-24 pb-10 md:pt-36"><div className="wrap"><h2 id="how" className="big max-w-[10ch]">How a project goes</h2><ol className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-4">{steps.map((s, i) => <li key={s.t} style={{ marginTop: `calc(${i} * var(--drop, 0px))` }} className="step"><span className="grid aspect-square max-w-[300px] place-items-center text-ink transition-[border-radius] duration-700" style={{ background: s.c, borderRadius: s.r }}><span className="mid font-display">{s.t}</span></span><h3 className="mt-5 font-sans text-xl font-bold tracking-normal">{s.w}</h3><p className="mt-1.5 max-w-[30ch] text-lg leading-snug">{s.d}</p></li>)}</ol></div></section>
      <Talk />
    </>
  );
}
