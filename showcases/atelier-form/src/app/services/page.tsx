import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@showcases/shared/photo";
import { Arrow } from "@/components/arrow";
import { Reveal } from "@/components/reveal";
import { photos } from "@/data/photos";
import { services } from "@/data/services";

export const metadata: Metadata = { title: "Services", description: "Residential architecture, interiors, renovation and small public buildings." };

export default function Services() {
  return (
    <>
      <div className="wrap grid12 items-end gap-y-6 pt-16 pb-16 md:pt-28 md:pb-28">
        <h1 className="t-page col-span-12 md:col-span-7">Services</h1>
        <p className="col-span-12 max-w-[42ch] text-stone md:col-span-5 md:pb-3">Four kinds of work, one way of doing it. Most clients begin with a short study before committing to anything larger.</p>
      </div>
      {services.map((s, i) => (
        <section key={s.id} id={s.id} className={`scroll-mt-6 ${i % 2 ? "bg-bone" : ""}`} aria-labelledby={`${s.id}-t`}>
          <div className="wrap grid12 items-center gap-y-10 py-16 md:py-28">
            <Reveal kind="uncover" className={`col-span-12 md:col-span-6 ${i % 2 ? "md:order-2 md:col-start-7" : ""}`}>
              <Photo photo={photos[s.photo]} alt={s.alt} sizes="(min-width: 768px) 48vw, 100vw" className="aspect-[4/3] w-full object-cover" />
            </Reveal>
            <div className={`col-span-12 md:col-span-5 ${i % 2 ? "md:col-start-1" : "md:col-start-8"}`}>
              <h2 id={`${s.id}-t`} className="t-xl">{s.name}</h2>
              <p className="mt-6 text-[1.125rem] leading-[1.7]">{s.text}</p>
              <ul className="mt-8">
                {s.includes.map((x) => <li key={x} className="border-t border-travertine py-3">{x}</li>)}
                <li className="border-t border-travertine py-3 text-stone">Usually takes {s.length}</li>
              </ul>
            </div>
          </div>
        </section>
      ))}
      <section className="wrap py-24 text-center md:py-44">
        <h2 className="t-page mx-auto max-w-[14ch]">Begin with a study.</h2>
        <p className="mx-auto mt-7 max-w-[46ch] text-[1.125rem] text-stone">Three weeks, a fixed fee and a small book of drawings that is yours to keep, whoever builds it.</p>
        <Link href="/contact/" className="btn mt-9">Ask about a study <Arrow /></Link>
      </section>
    </>
  );
}
