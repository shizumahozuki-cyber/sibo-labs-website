import type { Metadata } from "next";
import Link from "next/link";
import { Glyph } from "@/components/glyph";
import { solutions } from "@/data/content";

export const metadata: Metadata = { title: "Solutions", description: "Six kinds of work Nexora agents take on." };

export default function Solutions() {
  return (
    <>
      <section className="wrap pt-40 pb-16 md:pt-52 md:pb-24"><h1 className="h-page max-w-[13ch]">Agents with a job description</h1><p className="lead mt-7 max-w-[50ch]">Each one has a narrow task, a budget, a list of things it may touch and a person it reports to.</p></section>
      <div className="wrap pb-10">
        {solutions.map((s) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-t`} className="group grid gap-x-16 gap-y-8 border-t border-line py-14 md:grid-cols-[200px_1fr] md:py-20 lg:grid-cols-[240px_1.3fr_1fr]">
            <Glyph rows={s.glyph} className="size-36 md:size-full md:max-w-[240px]" />
            <div><h2 id={`${s.id}-t`} className="h-sec">{s.name}</h2><p className="mt-4 text-[1.25rem] leading-snug text-cyan">{s.line}</p><p className="lead mt-5 max-w-[52ch]">{s.text}</p></div>
            <ul className="md:col-start-2 lg:col-start-3 lg:pt-3">{s.does.map((d) => <li key={d} className="border-b border-line py-3.5">{d}</li>)}</ul>
          </section>
        ))}
      </div>
      <section className="wrap pb-32"><div className="panel flex flex-wrap items-center justify-between gap-6 p-8 md:p-12"><p className="h-card max-w-[28ch] font-display font-semibold">Not sure which one fits? Describe the work and we will tell you, including when it is none of them.</p><Link href="/contact/" className="btn">Describe the work</Link></div></section>
    </>
  );
}
