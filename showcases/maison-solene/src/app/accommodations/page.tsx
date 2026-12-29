import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@showcases/shared/photo";
import { ReserveLink } from "@/components/reserve-link";
import { Unveil } from "@/components/unveil";
import { photos } from "@/data/photos";
import { villas } from "@/data/resort";

export const metadata: Metadata = { title: "Villas and suites", description: "Cliff villas, pool pavilions, garden suites and the founder's own house." };

export default function Accommodations() {
  return (
    <>
      <section className="wrap pt-16 pb-20 text-center md:pt-24 md:pb-28">
        <h1 className="d-page mx-auto max-w-[13ch] text-champagne">Twenty-eight keys, no two views alike</h1>
        <p className="i-lg mx-auto mt-8 max-w-[38ch] text-sand">Every room faces water, a garden or both. None of them faces another room.</p>
      </section>
      <div className="wrap grid gap-28 pb-28 md:gap-44 md:pb-44">
        {villas.map((v, i) => (
          <Unveil as="article" key={v.slug} className="grid items-end gap-x-16 gap-y-8 lg:grid-cols-12">
            <Link href={`/accommodations/${v.slug}/`} aria-label={v.name} className={`group block overflow-hidden lg:col-span-8 ${i % 2 ? "lg:order-2" : ""}`}>
              <Photo photo={photos[v.cover]} alt={v.alt} sizes="(min-width: 1024px) 62vw, 100vw" className="aspect-[3/2] w-full object-cover transition-transform duration-[1800ms] ease-[var(--ease-slow)] group-hover:scale-[1.03]" />
            </Link>
            <div className="lg:col-span-4">
              <h2 className="d-xl text-champagne">{v.name}</h2>
              <p className="i-lg mt-3 text-sand">{v.line}</p>
              <dl className="mt-7 grid grid-cols-[auto_1fr] gap-x-8 gap-y-1.5 text-shade"><dt>Sleeps</dt><dd className="text-ivory">{v.sleeps}, {v.bedrooms.toLowerCase()}</dd><dt>Size</dt><dd className="text-ivory">{v.size}</dd><dt>From</dt><dd className="text-ivory">${v.rate.toLocaleString("en-US")} a night</dd></dl>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3"><Link href={`/accommodations/${v.slug}/`} className="btn">Look inside</Link><ReserveLink villa={v.slug} className="gold-link py-2">Request dates</ReserveLink></div>
            </div>
          </Unveil>
        ))}
      </div>
    </>
  );
}
