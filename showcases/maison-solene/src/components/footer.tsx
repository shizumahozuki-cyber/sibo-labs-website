import Link from "next/link";
import { Mark } from "./mark";

const links = [["The resort", "/resort/"], ["Villas", "/accommodations/"], ["Experiences", "/experiences/"], ["Dining", "/dining/"], ["Gallery", "/gallery/"], ["Reservations", "/reservations/"], ["Contact", "/contact/"]];

export function Footer() {
  return (
    <footer className="border-t border-gold/25 bg-night">
      <div className="wrap grid justify-items-center gap-12 py-20 text-center md:py-28">
        <Link href="/" aria-label="Maison Soléne, home" className="grid justify-items-center gap-4 text-champagne"><Mark className="size-16" /><span className="font-display text-[2.6rem] leading-none">Maison Soléne</span></Link>
        <nav aria-label="Footer"><ul className="flex flex-wrap justify-center gap-x-9 gap-y-2">{links.map(([l, h]) => <li key={h}><Link href={h} className="py-1 text-shade transition-colors hover:text-champagne">{l}</Link></li>)}</ul></nav>
        <address className="leading-relaxed text-shade not-italic">Cap Soléne, reached by our own boat<br />stay@maisonsolene.example<br />+00 555 0137</address>
        <p className="max-w-[64ch] border-t border-gold/20 pt-8 text-[1rem] text-shade">Maison Soléne is a fictional resort. Its architecture, rooms and views were modelled for this demonstration, and all rates are examples.</p>
      </div>
    </footer>
  );
}
