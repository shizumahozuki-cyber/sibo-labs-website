import type { Metadata } from "next";
import { ClinicMap } from "@/components/clinic-map";
import { MessageForm } from "@/components/message-form";
import { clinic } from "@/data/clinic";

export const metadata: Metadata = { title: "Contact", description: "Address, opening hours and a message form." };

export default function Contact() {
  return (
    <div className="wrap py-14 lg:py-20"><h1 className="h-page">Contact and location</h1>
      <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3"><div><h2 className="h-card">Address</h2><p className="mt-2">{clinic.address[0]}<br />{clinic.address[1]}</p><p className="mt-2 text-slate">Tram 4 to Linden. Parking on Mill Street.</p></div><div><h2 className="h-card">Phone and email</h2><p className="mt-2">{clinic.phone}<br />{clinic.email}</p></div><div><h2 className="h-card">Opening hours</h2><dl className="mt-2 grid grid-cols-[1fr_auto] gap-x-6">{clinic.hours.map(([d, h]) => <div key={d} className="contents"><dt>{d}</dt><dd className="font-medium tabular-nums">{h}</dd></div>)}</dl></div></div>
      <ClinicMap className="mt-12 h-[300px] w-full rounded-[28px] sm:h-[420px]" />
      <div className="mx-auto mt-16 max-w-[720px]"><MessageForm /></div></div>
  );
}
