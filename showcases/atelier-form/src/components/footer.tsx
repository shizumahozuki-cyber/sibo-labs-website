import Link from "next/link";
import { Mark } from "./mark";
import { projects } from "@/data/projects";

export function Footer() {
  return (
    <footer className="bg-ink text-travertine">
      <div className="wrap grid gap-14 pt-20 pb-10 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-8 md:pt-28">
        <div>
          <Mark className="size-14 text-white" />
          <p className="t-md mt-8 max-w-[22ch] font-serif font-light text-white">Architecture and interiors, drawn by hand and built to last.</p>
        </div>
        <nav aria-label="Projects">
          <h2 className="font-sans text-[0.9375rem] font-medium tracking-normal text-white">Projects</h2>
          <ul className="mt-4 grid gap-2">{projects.map((p) => <li key={p.slug}><Link className="hover:text-white" href={`/projects/${p.slug}/`}>{p.name}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Studio">
          <h2 className="font-sans text-[0.9375rem] font-medium tracking-normal text-white">Studio</h2>
          <ul className="mt-4 grid gap-2">
            <li><Link className="hover:text-white" href="/studio/">About us</Link></li>
            <li><Link className="hover:text-white" href="/services/">Services</Link></li>
            <li><Link className="hover:text-white" href="/contact/">Contact</Link></li>
          </ul>
        </nav>
        <address className="not-italic">
          <h2 className="font-sans text-[0.9375rem] font-medium tracking-normal text-white">Visit</h2>
          <p className="mt-4">14 Quarry Lane<br />Port Alda<br />studio@atelierform.example<br />+00 555 0114</p>
        </address>
        <p className="border-t border-white/15 pt-6 text-[0.9375rem] md:col-span-4">Atelier Form is a fictional studio. The buildings on this site were designed, modelled and rendered for this demonstration.</p>
      </div>
    </footer>
  );
}
