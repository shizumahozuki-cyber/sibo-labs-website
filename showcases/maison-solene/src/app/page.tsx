import Link from "next/link";
import { Photo } from "@showcases/shared/photo";
import { DayStory } from "@/components/day-story";
import { Gallery } from "@/components/gallery";
import { HourHero } from "@/components/hour-hero";
import { Reservation } from "@/components/reservation";
import { Unveil } from "@/components/unveil";
import { VillaRail } from "@/components/villa-rail";
import { photos } from "@/data/photos";
import { facts, restaurants } from "@/data/resort";

export default function Home() {
  const table = restaurants[0];
  return (
    <>
      <HourHero />

      <section className="wrap py-28 md:py-48">
        <Unveil className="mx-auto max-w-[980px] text-center">
          <h2 className="d-xl">A small place with a very large view.</h2>
          <p className="i-lg mx-auto mt-9 max-w-[36ch] text-sand">Soléne Marchand came here for a weekend and stayed thirty-one years. We have tried not to change much since.</p>
          <Link href="/resort/" className="gold-link mt-9 py-2">Read the story</Link>
        </Unveil>
        <dl className="mt-24 grid gap-10 border-t border-gold/25 pt-12 md:grid-cols-3">
          {facts.map(([t, d]) => <div key={t}><dt className="d-lg text-champagne">{t}</dt><dd className="mt-3 max-w-[32ch] text-shade">{d}</dd></div>)}
        </dl>
      </section>

      <section className="overflow-hidden bg-ember py-24 md:py-40" aria-labelledby="villas">
        <div className="wrap"><h2 id="villas" className="d-page max-w-[12ch]">Four ways to wake up here</h2></div>
        <VillaRail />
      </section>

      <section className="wrap py-24 md:py-40" aria-labelledby="day">
        <h2 id="day" className="d-page max-w-[11ch] pb-6 lg:pb-0">One day at Soléne</h2>
        <DayStory />
      </section>

      <section className="paper" aria-labelledby="table">
        <div className="grid lg:grid-cols-[1.15fr_1fr]">
          <Photo photo={photos.dining} alt="Table set for dinner on the terrace under woven lamps, sea and violet sky behind" sizes="(min-width: 1024px) 55vw, 100vw" className="aspect-[4/3] size-full object-cover lg:aspect-auto" />
          <Unveil className="px-[clamp(22px,5vw,96px)] py-20 text-center lg:py-32">
            <h2 id="table" className="d-xl">{table.name}</h2>
            <p className="mt-3">{table.hours}</p>
            <ul className="mt-12 grid gap-7">
              {table.menu.map(([k, v]) => <li key={k}><span className="block text-[1rem] text-[#7a6a52]">{k}</span><span className="i-lg text-[1.5rem]!">{v}</span></li>)}
            </ul>
            <Link href="/dining/" className="gold-link mt-12 py-2">See both restaurants</Link>
          </Unveil>
        </div>
      </section>

      <section className="wrap py-24 md:py-40" aria-labelledby="pictures">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16"><h2 id="pictures" className="d-page">Looking around</h2><Link href="/gallery/" className="gold-link py-2">Open the gallery</Link></div>
        <Gallery limit={4} />
      </section>

      <section className="paper py-24 md:py-40" aria-labelledby="stay">
        <div className="wrap">
          <h2 id="stay" className="d-page max-w-[12ch]">Write to us about your stay</h2>
          <p className="i-lg mt-6 mb-16 max-w-[38ch] md:mb-24">Choose your dates and your villa. The letter writes itself, and a person reads it.</p>
          <Reservation compact />
        </div>
      </section>
    </>
  );
}
