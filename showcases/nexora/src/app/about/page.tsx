import type { Metadata } from "next";
import Link from "next/link";
import { Glyph } from "@/components/glyph";

export const metadata: Metadata = { title: "About", description: "Why Nexora exists and how the team works." };

const rules = [["We go where the work is", "Before writing code we spend a week doing the job, badly, next to the people who do it well."], ["We publish what went wrong", "Every quarter we write up our failures. Customers read those more than the case studies."], ["We build the off switch first", "If we cannot stop it cleanly, we do not start it."]];
const years = [["2019", "Four people and a mail inbox nobody wanted to sort."], ["2021", "Relay opens to its first customers."], ["2023", "Lens reads its first handwritten form without help."], ["2025", "Grid gives operations teams one place to watch everything."]];

export default function About() {
  return (
    <>
      <section className="wrap grid items-end gap-12 pt-40 pb-20 md:pt-52 lg:grid-cols-[1.5fr_1fr]"><div><h1 className="h-page max-w-[13ch]">We like work. We dislike chores.</h1><p className="lead mt-7 max-w-[50ch]">Nexora started when its founders realised they spent Mondays copying numbers from one window to another. We think computers should do that, and tell you about it.</p></div><Glyph rows="1000001 0100010 0010100 0001000 0010100 0100010 1000001" className="group hidden w-full max-w-[300px] justify-self-end lg:block" /></section>
      <section className="border-y border-line bg-deep"><div className="section wrap grid gap-x-12 gap-y-12 md:grid-cols-3">{rules.map(([t, d]) => <div key={t}><h2 className="h-card">{t}</h2><p className="lead mt-3">{d}</p></div>)}</div></section>
      <section className="section wrap"><h2 className="h-sec">So far</h2><ol className="mt-12">{years.map(([y, t]) => <li key={y} className="grid gap-x-10 gap-y-1 border-t border-line py-7 last:border-b sm:grid-cols-[200px_1fr]"><span className="font-mono text-[1.35rem] text-cyan">{y}</span><span className="font-display text-[1.35rem] leading-snug font-medium tracking-[-0.02em]">{t}</span></li>)}</ol><p className="mt-8 text-fog">A fictional history for a fictional company.</p><Link href="/contact/" className="btn mt-10">Talk to us</Link></section>
    </>
  );
}
