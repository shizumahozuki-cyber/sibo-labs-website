import Link from "next/link";
import { editions } from "@/data/cars";
import { Wordmark } from "./logo";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-slate bg-black pt-16 pb-10">
      <div className="wrap grid gap-12 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div><Wordmark className="text-[1.35rem]" /><p className="mt-6 max-w-[34ch] text-steel">Electric cars built around one driver, in the middle.</p></div>
        <div><h2 className="text-base font-normal tracking-normal text-steel">Vehicles</h2><ul className="mt-3 grid gap-1">{editions.map((e) => <li key={e.slug}><Link className="inline-flex min-h-9 items-center hover:text-white hover:underline hover:underline-offset-4" href={`/vehicles/${e.slug}/`}>{e.name}</Link></li>)}</ul></div>
        <div><h2 className="text-base font-normal tracking-normal text-steel">Inside</h2><ul className="mt-3 grid gap-1">{[["Technology", "/technology/"], ["Performance", "/performance/"], ["Design", "/design/"], ["Story", "/story/"]].map(([n, h]) => <li key={h}><Link className="inline-flex min-h-9 items-center hover:text-white hover:underline hover:underline-offset-4" href={h}>{n}</Link></li>)}</ul></div>
        <div><h2 className="text-base font-normal tracking-normal text-steel">Talk to us</h2><ul className="mt-3 grid gap-1"><li><Link className="inline-flex min-h-9 items-center hover:text-white hover:underline hover:underline-offset-4" href="/contact/">Reserve or ask</Link></li><li className="flex min-h-9 items-center">hello@vantor.example</li></ul></div>
      </div>
      <p className="wrap mt-16 text-[0.95rem] text-steel">Vantor is a fictional car maker. Figures are design targets for a car that does not exist. 3D model based on “Car Concept” by Eric Chadwick, Darmstadt Graphics Group, CC BY 4.0, modified.</p>
    </footer>
  );
}
