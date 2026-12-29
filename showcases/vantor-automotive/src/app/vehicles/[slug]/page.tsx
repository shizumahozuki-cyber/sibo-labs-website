import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@showcases/shared/photo";
import { Configurator } from "@/components/configurator";
import { RangeTool } from "@/components/tools/range";
import { editions, findEdition } from "@/data/cars";
import { photos } from "@/data/photos";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => editions.map((e) => ({ slug: e.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> { const e = findEdition((await params).slug); return { title: e?.name, description: e?.about }; }

export default async function Vehicle({ params }: Props) {
  const e = findEdition((await params).slug); if (!e) notFound();
  const next = editions[(editions.indexOf(e) + 1) % editions.length]; const picture = e.wing ? photos.track : e.motors === 3 ? photos.top : photos.wheel;
  return (
    <>
      <Configurator edition={e} />
      <section className="wrap py-[clamp(80px,11vw,180px)]" aria-labelledby="figures"><h2 id="figures" className="sr-only">Key figures</h2><dl className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">{[[e.zero.toFixed(1), "seconds to 100 km/h"], [`${e.kw}`, "kW"], [`${e.torque.toLocaleString("en-US")}`, "Nm"], [`${e.top}`, "km/h, limited"]].map(([v, l]) => <div key={l} className="flex flex-col-reverse border-t border-slate pt-5"><dt className="mt-2 text-steel">{l}</dt><dd className="num text-[clamp(3rem,6.4vw,7rem)] leading-none">{v}</dd></div>)}</dl></section>
      <section className="grid items-stretch md:grid-cols-2" aria-label="About this car"><figure className="relative min-h-[70vh] overflow-hidden"><Photo photo={picture} alt={e.wing ? "Silver track prototype with a fixed rear wing under the pavilion" : e.motors === 3 ? "Vantor seen from above" : "Front wheel and brake"} sizes="(min-width: 768px) 50vw, 100vw" className={`absolute inset-0 size-full object-cover ${e.wing ? "object-[96%_50%]" : ""}`} /></figure><div className="flex flex-col justify-center px-[clamp(20px,4.2vw,72px)] py-16"><p className="t-mid text-white">{e.about}</p><ul className="mt-9">{e.extra.map((x) => <li key={x} className="border-t border-slate py-4 text-lg last:border-b">{x}</li>)}</ul></div></section>
      <section className="wrap py-[clamp(80px,11vw,180px)]" aria-labelledby="far"><h2 id="far" className="t-big mb-12 max-w-[14ch]">How far depends on you</h2><RangeTool edition={e} /></section>
      <Link href={`/vehicles/${next.slug}/`} className="group relative block overflow-hidden border-t border-slate"><Photo photo={photos[next.photo]} alt="" className="w-full opacity-60 transition-opacity duration-700 group-hover:opacity-100 max-md:aspect-[4/3] max-md:object-cover" /><span className="wrap absolute inset-0 flex flex-col justify-end pb-[clamp(24px,4vw,64px)]"><span className="text-lg">Next</span><span className="t-page font-light tracking-[-0.045em] text-white [font-stretch:125%]">{next.name}</span></span></Link>
    </>
  );
}
