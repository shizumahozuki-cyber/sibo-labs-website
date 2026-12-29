import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@showcases/shared/photo";
import { Closing } from "@/components/closing";
import { editions, money } from "@/data/cars";
import { photos } from "@/data/photos";

export const metadata: Metadata = { title: "Vehicles", description: "One car, three temperaments: Vantor ONE, ONE S and ONE R, with specifications side by side." };
const rows: [string, (e: (typeof editions)[number]) => string][] = [["Motors", (e) => `${e.motors}`], ["Power", (e) => `${e.kw} kW`], ["0 to 100 km/h", (e) => `${e.zero.toFixed(1)} s`], ["Top speed", (e) => `${e.top} km/h`], ["Range at 110 km/h", (e) => `${e.range} km`], ["Battery", (e) => `${e.battery} kWh`], ["Weight", (e) => `${e.mass.toLocaleString("en-US")} kg`], ["Seats", (e) => (e.wing ? "1" : "3")], ["From", (e) => money(e.price)]];

export default function Vehicles() {
  return (
    <>
      <header className="wrap pt-40 pb-6 md:pt-52"><h1 className="t-page max-w-[12ch]">One car, three temperaments</h1></header>
      <ul>{editions.map((e, i) => <li key={e.slug}><Link href={`/vehicles/${e.slug}/`} className="model group relative flex flex-col overflow-hidden md:block"><h2 className="wrap relative z-10 pt-[clamp(20px,3vw,56px)] font-mark text-[clamp(2.2rem,7.4vw,8.4rem)] leading-none tracking-[0.02em] md:absolute md:inset-x-0 md:top-0">{e.short}</h2><Photo photo={photos[e.photo]} alt={`${e.name} from the side`} priority={i === 0} className="w-full transition-transform duration-[1.4s] ease-out group-hover:-translate-x-[1.5%] max-md:-mt-4 max-md:aspect-[3/2] max-md:object-cover" /><div className="wrap relative flex flex-wrap items-end justify-between gap-x-10 gap-y-3 pb-[clamp(28px,3vw,56px)] md:absolute md:inset-x-0 md:bottom-0"><p className="t-mid max-w-[24ch] text-white">{e.line}</p><p className="flex items-baseline gap-6 text-lg"><span className="tabular-nums">{e.zero.toFixed(1)} s</span><span className="tabular-nums">{e.range} km</span><span className="link !min-h-0 pb-1">See it</span></p></div></Link></li>)}</ul>
      <section aria-labelledby="compare" className="wrap py-[clamp(80px,11vw,180px)]"><h2 id="compare" className="t-big">Side by side</h2><div className="mt-10 overflow-x-auto" tabIndex={0} role="region" aria-label="Specification table"><table className="w-full min-w-[620px] border-collapse text-left"><thead><tr className="border-b border-steel"><td className="w-[28%]" />{editions.map((e) => <th key={e.slug} scope="col" className="py-4 pr-6 text-lg font-normal text-white">{e.short}</th>)}</tr></thead><tbody>{rows.map(([n, f]) => <tr key={n} className="border-b border-slate transition-colors hover:bg-coal"><th scope="row" className="py-4 pr-6 font-normal text-steel">{n}</th>{editions.map((e) => <td key={e.slug} className="py-4 pr-6 text-lg text-white tabular-nums">{f(e)}</td>)}</tr>)}</tbody></table></div><p className="mt-5 text-steel">Fictional design targets. The acceleration and range figures are the ones our performance tools calculate.</p></section>
      <Closing title="Not sure which?" text="Tell us how you drive. We will tell you which one we would pick, and why." />
    </>
  );
}
