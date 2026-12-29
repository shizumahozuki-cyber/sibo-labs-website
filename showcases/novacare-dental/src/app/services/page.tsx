import type { Metadata } from "next";
import { ServiceCard } from "@/components/service-card";
import { ToothMap } from "@/components/tooth-map";
import { services } from "@/data/clinic";

export const metadata: Metadata = { title: "Dental services", description: "Check-ups, fillings, cosmetic dentistry, orthodontics, implants and care for children." };

export default function Services() {
  return (
    <>
      <section className="wrap pt-14 lg:pt-20"><h1 className="h-page max-w-[16ch]">Dental services, in plain words</h1><p className="lead mt-5">Each page says what the treatment is, when it is worth considering, what happens and what to expect afterwards.</p>
        <h2 className="sr-only">All services</h2><ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{services.map((s) => <li key={s.slug}><ServiceCard service={s} /></li>)}</ul></section>
      <section className="section wrap" aria-labelledby="where"><ToothMap /></section>
    </>
  );
}
