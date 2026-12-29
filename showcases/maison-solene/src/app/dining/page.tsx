import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@showcases/shared/photo";
import { Unveil } from "@/components/unveil";
import { photos } from "@/data/photos";
import { restaurants } from "@/data/resort";

export const metadata: Metadata = { title: "Dining", description: "La Table Basse and Bar Citron at Maison Soléne." };

export default function Dining() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="lens"><Photo priority photo={photos.dining} alt="Table set for dinner on the terrace under woven lamps, sea and violet sky behind" className="aspect-[4/5] w-full object-cover sm:aspect-[16/9] lg:max-h-[86svh]" /></div>
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(13_11_9/0.88),transparent_60%)]" />
        <div className="wrap absolute inset-x-0 bottom-0 pb-10 md:pb-16"><h1 className="d-page max-w-[12ch] text-champagne">Dinner follows the boat</h1></div>
      </section>
      <div className="paper">
        {restaurants.map((r, i) => (
          <section key={r.name} className="wrap grid gap-x-24 gap-y-12 border-b border-[#d5c6aa] py-24 last:border-0 md:py-36 lg:grid-cols-2">
            <Unveil className={i ? "lg:order-2" : ""}>
              <h2 className="d-page">{r.name}</h2><p className="i-lg mt-4">{r.kind}</p><p className="mt-7 max-w-[44ch]">{r.text}</p>
              <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-8 gap-y-1"><dt className="text-[#7a6a52]">Open</dt><dd>{r.hours}</dd><dt className="text-[#7a6a52]">Seats</dt><dd>{r.seats}</dd></dl>
            </Unveil>
            <div className="bg-white px-8 py-12 text-center shadow-[0_30px_80px_-50px_rgb(60_44_20/0.6)] md:px-14 md:py-16">
              <p className="font-display text-[1.6rem]">Today</p>
              <ul className="mt-8 grid gap-6">{r.menu.map(([k, v]) => <li key={k}><span className="block text-[1rem] text-[#7a6a52]">{k}</span><span className="i-lg text-[1.5rem]!">{v}</span></li>)}</ul>
            </div>
          </section>
        ))}
        <section className="wrap grid items-center gap-14 pb-28 md:grid-cols-2 md:pb-40"><Photo photo={photos.still} alt="Oranges, juice and linen on a stone table with palm shadows on the wall" sizes="(min-width: 768px) 46vw, 100vw" className="aspect-[4/5] w-full object-cover" /><div><h2 className="d-xl max-w-[12ch]">Breakfast comes to you</h2><p className="mt-6 max-w-[42ch]">On the terrace, in the garden, in bed or on the third step of the pool. Tell your host the night before, or do not, and be surprised.</p><Link href="/reservations/" className="btn btn-ink mt-9">Request a stay</Link></div></section>
      </div>
    </>
  );
}
