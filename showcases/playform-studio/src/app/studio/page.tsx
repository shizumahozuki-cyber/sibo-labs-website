import type { Metadata } from "next";
import { Belt } from "@/components/belt";
import { Face } from "@/components/face";
import { Talk } from "@/components/talk";
import { people, rules } from "@/data/people";

export const metadata: Metadata = { title: "Studio", description: "Seven people, one dog and five house rules. Meet Playform Studio." };

export default function Studio() {
  return (
    <>
      <header className="bg-pink pt-40 pb-24 text-ink md:pt-52 md:pb-36"><div className="wrap"><h1 className="mega">Seven people, <span className="brush inline-block rotate-2 text-[1.1em] tracking-[-0.02em] text-[#3d0fb0]">one dog,</span> no meeting room</h1><p className="mt-12 max-w-[34ch] text-[clamp(1.3rem,2vw,2rem)] leading-snug font-bold md:ml-auto">We work in an old boat shed with a workshop at one end and a piano nobody can play at the other. Everything we sell was made on that floor first.</p></div></header>
      <section aria-labelledby="people" className="bg-ink"><h2 id="people" className="sr-only">People</h2><ul className="grid grid-cols-2 lg:grid-cols-4">{people.map((p) => <li key={p.name} className="person group relative overflow-hidden" style={{ background: p.bg, color: ["#6d2bff", "#2f5bff"].includes(p.bg) ? "#fff" : "#0c0a12" }}><Face p={p} /><div className="px-4 pt-3 pb-6 md:px-6 md:pb-8"><h3 className="small-d">{p.name}</h3><p className="mt-1.5 text-lg font-bold">{p.job}</p><p className="mt-2 leading-snug">{p.line}</p></div></li>)}</ul></section>
      <div className="overflow-x-clip"><Belt tilt={1.2} bg="#ffc81f" fg="#0c0a12" items={["Harbour Yard", "Dock 12", "The yellow door", "Mind the dog", "Kettle is on"]} /></div>
      <section aria-labelledby="rules" className="bg-plaster py-24 text-ink md:py-36"><div className="wrap"><h2 id="rules" className="big">House rules</h2><ol className="mt-10 md:mt-16">{rules.map((r, i) => <li key={r} className="rule big !text-[clamp(2rem,6.4vw,6.6rem)] !leading-[0.98]" style={{ "--c": ["#6d2bff", "#ff5a1f", "#ff5cab", "#2f5bff", "#0c0a12"][i], paddingLeft: `${[0, 9, 3, 16, 6][i]}%` } as React.CSSProperties}><span className="font-display">{r}</span></li>)}</ol></div></section>
      <Talk />
    </>
  );
}
