import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@showcases/shared/photo";
import { ReserveLink } from "@/components/reserve-link";
import { Unveil } from "@/components/unveil";
import { photos } from "@/data/photos";
import { findVilla, villas } from "@/data/resort";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => villas.map((v) => ({ slug: v.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const v = findVilla((await params).slug);
  return { title: v?.name, description: v?.line };
}

export default async function VillaPage({ params }: Props) {
  const v = findVilla((await params).slug);
  if (!v) notFound();
  const others = villas.filter((o) => o.slug !== v.slug);
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="lens"><Photo priority photo={photos[v.cover]} alt={v.alt} className="aspect-[4/5] w-full object-cover sm:aspect-[16/9] lg:max-h-[82svh]" /></div>
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(13_11_9/0.92),rgb(13_11_9/0.5)_32%,transparent_66%)]" />
        <div className="wrap absolute inset-x-0 bottom-0 pb-10 md:pb-16"><h1 className="d-page text-champagne">{v.name}</h1><p className="i-lg mt-3">{v.line}</p></div>
      </section>
      <section className="wrap grid gap-x-20 gap-y-14 py-20 lg:grid-cols-[1fr_360px] lg:py-32">
        <div>
          <div className="grid max-w-[60ch] gap-6 text-[1.3rem] leading-[1.65]">{v.text.map((t) => <p key={t}>{t}</p>)}</div>
          <h2 className="d-lg mt-16">What comes with it</h2>
          <ul className="mt-6 grid gap-x-12 sm:grid-cols-2">{v.features.map((x) => <li key={x} className="border-t border-gold/25 py-4 text-shade">{x}</li>)}</ul>
        </div>
        <aside className="h-fit border border-gold/35 p-8 lg:sticky lg:top-10">
          <p className="text-[2.6rem] leading-none font-light text-champagne tabular-nums">${v.rate.toLocaleString("en-US")}</p>
          <p className="text-shade">a night, example rate</p>
          <dl className="mt-7 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2"><dt className="text-shade">Sleeps</dt><dd>{v.sleeps}</dd><dt className="text-shade">Rooms</dt><dd>{v.bedrooms}</dd><dt className="text-shade">Size</dt><dd>{v.size}</dd><dt className="text-shade">We have</dt><dd>{v.count}</dd></dl>
          <ReserveLink villa={v.slug} className="btn mt-8 w-full">Request dates</ReserveLink>
        </aside>
      </section>
      <Unveil className="wrap pb-24 md:pb-40"><Photo photo={photos[v.second]} alt={v.secondAlt} className="max-h-[92svh] w-full object-cover" /></Unveil>
      <section className="border-t border-gold/25 bg-ember py-20 md:py-28" aria-labelledby="others">
        <div className="wrap"><h2 id="others" className="d-xl">Also on the cape</h2>
          <ul className="mt-10 grid gap-8 sm:grid-cols-3">{others.map((o) => <li key={o.slug}><Link href={`/accommodations/${o.slug}/`} className="group block"><div className="overflow-hidden"><Photo photo={photos[o.cover]} alt={o.alt} sizes="(min-width: 640px) 30vw, 100vw" className="aspect-[4/3] w-full object-cover transition-transform duration-[1500ms] group-hover:scale-[1.04]" /></div><h3 className="d-lg mt-4 text-champagne">{o.name}</h3><p className="text-shade">{o.line}</p></Link></li>)}</ul>
        </div>
      </section>
    </>
  );
}
