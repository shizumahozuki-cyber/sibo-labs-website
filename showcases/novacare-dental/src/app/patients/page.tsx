import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@showcases/shared/photo";
import { clinic } from "@/data/clinic";
import { photos } from "@/data/photos";

export const metadata: Metadata = { title: "Patient information", description: "How to prepare, what it costs, comfort options and aftercare." };

const parts = [
  { id: "before", title: "Before your visit", text: "Arrive ten minutes early the first time. Eat as you normally would unless we have told you otherwise.", list: ["A list of medicines and allergies", "Insurance details, if you have cover", "Recent X-rays from another clinic", "For under-sixteens, a parent or guardian"] },
  { id: "cost", title: "Cost and estimates", text: "You receive a written estimate before treatment. It shows each step, what is optional, and how long the price holds.", list: ["No charge to change an appointment a day ahead", "Payment by card or transfer after each visit", "Stages available for longer treatments"] },
  { id: "comfort", title: "If you are nervous", text: "You are in good company. Tell us when you book and we will plan the first visit around it.", list: ["A visit just to talk, with no treatment", "A stop signal we always follow", "Breaks whenever you want one", "Headphones, a blanket, the quiet room"] },
  { id: "after", title: "After treatment", text: "You go home with written advice and a number to call. Someone will check on you the next day after longer treatments.", list: ["Wait for numbness to pass before eating", "Use pain relief only as advised for you", "Call us about swelling, fever or bleeding that continues"] },
];

export default function Patients() {
  return (
    <>
      <section className="bg-mist"><div className="wrap grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20"><div><h1 className="h-page">Everything to know before you come</h1><p className="lead mt-5">Five minutes of reading that makes the visit easier.</p><nav aria-label="On this page" className="mt-7"><ul className="flex flex-wrap gap-2.5">{parts.map((p) => <li key={p.id}><a href={`#${p.id}`} className="pick font-medium">{p.title}</a></li>)}</ul></nav></div><Photo priority photo={photos.tray} alt="Clean instruments on a tray" sizes="(min-width: 1024px) 46vw, 100vw" className="aspect-[4/3] w-full rounded-[28px] object-cover" /></div></section>
      <div className="section wrap grid gap-20 lg:gap-24">{parts.map((p) => <section key={p.id} id={p.id} className="grid gap-x-20 gap-y-6 lg:grid-cols-2" aria-labelledby={`${p.id}-t`}><div><h2 id={`${p.id}-t`} className="h-sec">{p.title}</h2><p className="lead mt-4">{p.text}</p></div><ul className="border-t border-line">{p.list.map((x) => <li key={x} className="border-b border-line py-4 text-[1.1rem]">{x}</li>)}</ul></section>)}</div>
      <section className="wrap pb-20 lg:pb-28"><div className="rounded-[28px] bg-navy p-8 text-white sm:p-12"><h2 className="h-sec">In pain right now?</h2><p className="mt-4 max-w-[58ch] text-[1.15rem] text-[#c8d6ea]">Call {clinic.phone} during opening hours and we will try to see you today. If swelling makes it hard to breathe or swallow, go to emergency care straight away.</p><Link href="/appointment/" className="btn btn-white mt-8">Request a visit</Link></div></section>
    </>
  );
}
