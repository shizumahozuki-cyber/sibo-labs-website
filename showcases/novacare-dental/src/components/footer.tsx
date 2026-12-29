import Link from "next/link";
import { clinic, services } from "@/data/clinic";
import { Mark } from "./logo";

export function Footer() {
  return (
    <footer className="bg-navy text-[#c8d6ea]">
      <div className="wrap grid gap-12 py-16 sm:grid-cols-2 md:py-20 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div><Mark className="size-12 text-white" /><p className="mt-5 max-w-[30ch]">Calm, clear dental care for every age, on the second floor of 48 Linden Avenue.</p><Link href="/appointment/" className="btn btn-white mt-7">Book appointment</Link></div>
        <nav aria-label="Services"><h2 className="font-semibold text-white">Services</h2><ul className="mt-4 grid gap-2.5">{services.map((s) => <li key={s.slug}><Link className="hover:text-white hover:underline" href={`/services/${s.slug}/`}>{s.name}</Link></li>)}</ul></nav>
        <nav aria-label="Clinic"><h2 className="font-semibold text-white">Clinic</h2><ul className="mt-4 grid gap-2.5">{[["About", "/about/"], ["Our dentists", "/dentists/"], ["Patient information", "/patients/"], ["FAQs", "/faqs/"], ["Contact", "/contact/"]].map(([l, h]) => <li key={h}><Link className="hover:text-white hover:underline" href={h}>{l}</Link></li>)}</ul></nav>
        <div><h2 className="font-semibold text-white">Opening hours</h2><dl className="mt-4 grid grid-cols-[1fr_auto] gap-x-6 gap-y-2.5">{clinic.hours.map(([d, h]) => <div key={d} className="contents"><dt>{d}</dt><dd className="text-white tabular-nums">{h}</dd></div>)}</dl><p className="mt-6">{clinic.phone}<br />{clinic.email}</p></div>
      </div>
      <div className="border-t border-white/15"><p className="wrap py-6 text-[0.9375rem]">Novacare Dental is a fictional clinic. The people are invented, and health information here is general and does not replace advice from a dentist.</p></div>
    </footer>
  );
}
