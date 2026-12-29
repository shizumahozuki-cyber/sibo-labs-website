import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@showcases/shared/photo";
import { Arrow } from "@/components/arrow";
import { Reveal } from "@/components/reveal";
import { photos } from "@/data/photos";

export const metadata: Metadata = { title: "Studio", description: "How Atelier Form works, and the people who do it." };

const steps = [
  { name: "Walk", text: "We visit at dawn and again at dusk, with the people who will live there. Most of the plan is decided by where they stop walking.", time: "2 weeks" },
  { name: "Draw", text: "Sections before plans, by hand before computer. You see three directions and one of them is usually wrong in a useful way.", time: "3 months" },
  { name: "Model", text: "A wooden model at 1:50 sits on your table for a fortnight. Changes at this stage cost a glue stick.", time: "1 month" },
  { name: "Build", text: "A partner is on site every week. We keep the same builders where we can, because trust is faster than paperwork.", time: "12 to 18 months" },
  { name: "Return", text: "We come back after one winter and one summer to fix what the weather noticed and we did not.", time: "Year two" },
];

const people = [
  { name: "Ines Aldervane", role: "Founding partner", text: "Trained as a stonemason before architecture. Draws the sections." },
  { name: "Tomas Rehn", role: "Partner", text: "Runs construction. Has never lost an argument with a site manager, or admitted to one." },
  { name: "Noor Castellan", role: "Interiors lead", text: "Chooses three materials, then removes one." },
  { name: "Elio Brandt", role: "Model maker", text: "Built every model in the studio, including the ones we pretend not to remember." },
];

export default function Studio() {
  return (
    <>
      <div className="wrap grid12 gap-y-12 pt-16 md:pt-28">
        <h1 className="t-page col-span-12 max-w-[13ch] lg:col-span-11">A small studio, on purpose.</h1>
        <Reveal kind="uncover" className="col-span-12 md:col-span-8 md:col-start-5 md:mt-10">
          <Photo priority photo={photos.reading} alt="Reading room with a linen sofa and oak bookshelves in afternoon sun" sizes="(min-width: 768px) 66vw, 100vw" className="aspect-[3/2] w-full object-cover" />
        </Reveal>
      </div>

      <section className="wrap grid12 gap-y-10 py-24 md:py-40">
        <h2 className="t-xl col-span-12 md:col-span-4">What we believe</h2>
        <div className="col-span-12 grid gap-7 text-[1.125rem] leading-[1.7] md:col-span-7 md:col-start-6">
          <p className="t-lg font-serif font-light">A good building asks for very little and keeps giving. That takes longer to draw and less time to explain.</p>
          <p>We work with thick walls, deep windows and daylight, because they do not need a manual. We choose materials that get better when they are touched, and we show how things are joined so they can be repaired.</p>
          <p>We stay small so the person who draws your stair is the person who answers when you call about it.</p>
        </div>
      </section>

      <section className="bg-bone py-24 md:py-40" aria-labelledby="process">
        <div className="wrap">
          <h2 id="process" className="t-xl">How a house happens</h2>
          <ol className="mt-12 md:mt-16">
            {steps.map((s) => (
              <Reveal as="li" key={s.name} className="grid12 gap-y-2 border-t border-[#cfc4b2] py-8 md:py-10">
                <h3 className="t-xl col-span-12 md:col-span-4">{s.name}</h3>
                <p className="col-span-12 max-w-[52ch] md:col-span-6">{s.text}</p>
                <p className="t-note col-span-12 md:col-span-2 md:text-right">{s.time}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap py-24 md:py-40" aria-labelledby="people">
        <h2 id="people" className="t-xl">People</h2>
        <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {people.map((p) => (
            <li key={p.name} className="border-t border-ink pt-5">
              <h3 className="t-md">{p.name}</h3>
              <p className="t-note">{p.role}</p>
              <p className="mt-4 max-w-[32ch]">{p.text}</p>
            </li>
          ))}
        </ul>
        <p className="t-note mt-14">Names and biographies are invented for this demonstration.</p>
        <Link href="/contact/" className="btn mt-10">Work with us <Arrow /></Link>
      </section>
    </>
  );
}
