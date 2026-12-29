import Link from "next/link";
import { works } from "@/data/work";

export function Footer() {
  return (
    <footer className="bg-ink pt-20 pb-8 text-plaster">
      <div className="wrap grid gap-x-10 gap-y-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <p className="small-d max-w-[16ch] font-display">Made by hand, then by computer, then by hand again.</p>
        <div><h2 className="font-sans text-base font-bold tracking-normal text-lime">Work</h2><ul className="mt-3 grid gap-1.5">{works.map((w) => <li key={w.slug}><Link className="wobble" href={`/work/${w.slug}/`}>{w.name}</Link></li>)}</ul></div>
        <div><h2 className="font-sans text-base font-bold tracking-normal text-pink">Studio</h2><ul className="mt-3 grid gap-1.5"><li><Link className="wobble" href="/services/">Services</Link></li><li><Link className="wobble" href="/studio/">People and rules</Link></li><li><Link className="wobble" href="/contact/">Contact</Link></li></ul></div>
        <address className="not-italic"><h2 className="font-sans text-base font-bold tracking-normal text-sun">Visit</h2><p className="mt-3">Dock 12, the yellow door<br />Harbour Yard<br />hello@playform.example</p></address>
      </div>
      <p className="mt-10 overflow-x-clip" aria-hidden="true"><span className="font-display block text-center text-[17.6vw] leading-[1.16] tracking-[-0.06em] whitespace-nowrap">{[..."Playform"].map((c, i) => <span key={i} className="jump inline-block" style={{ "--c": ["#b9ff2c", "#ff5cab", "#ffc81f", "#6d2bff", "#ff5a1f", "#2f5bff", "#b9ff2c", "#ff5cab"][i] } as React.CSSProperties}>{c}</span>)}</span></p>
      <p className="wrap mt-[3vw] text-base opacity-70">Playform Studio is a fictional studio. The projects and people here were invented for this demonstration.</p>
    </footer>
  );
}
