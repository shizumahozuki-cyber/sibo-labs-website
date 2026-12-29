import type { Metadata } from "next";
import Link from "next/link";
import { GridView, LensView, RelayView } from "@/components/product-views";
import { products } from "@/data/content";

export const metadata: Metadata = { title: "Products", description: "Relay, Lens and Grid: build agents, read documents, watch the work." };

const views = { relay: RelayView, lens: LensView, grid: GridView };

export default function Products() {
  return (
    <>
      <section className="wrap pt-40 pb-16 md:pt-52 md:pb-24"><h1 className="h-page max-w-[12ch]">Build it, feed it, watch it</h1><p className="lead mt-7 max-w-[46ch]">Three products that work alone and get better together. Every screen below responds, so press things.</p></section>
      {products.map((p) => { const View = views[p.id]; return (
        <section key={p.id} id={p.id} aria-labelledby={`${p.id}-t`} className="border-t border-line"><div className="section wrap grid gap-10 *:min-w-0 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
          <div><h2 id={`${p.id}-t`} className="h-page">{p.name}</h2><p className="mt-4 text-[1.35rem] leading-snug text-cyan">{p.line}</p><p className="lead mt-5">{p.text}</p><ul className="mt-8">{p.points.map((x) => <li key={x} className="border-t border-line py-3.5 last:border-b">{x}</li>)}</ul></div>
          <div className="panel min-h-[440px] self-start p-4 sm:p-6"><View /></div>
        </div></section>); })}
      <section className="bg-electric"><div className="wrap flex flex-wrap items-center justify-between gap-8 py-20"><h2 className="h-sec max-w-[16ch]">See it on your own documents</h2><Link href="/contact/" className="btn bg-white! hover:shadow-none!">Book a walkthrough</Link></div></section>
    </>
  );
}
