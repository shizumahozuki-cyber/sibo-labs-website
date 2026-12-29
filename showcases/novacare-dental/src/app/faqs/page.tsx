import type { Metadata } from "next";
import Link from "next/link";
import { FaqList } from "@/components/faq-list";
import { faqs } from "@/data/clinic";

export const metadata: Metadata = { title: "Frequently asked questions", description: "Answers about visits, cost, comfort and emergencies." };

export default function Faqs() {
  return (
    <div className="wrap py-14 lg:py-20"><h1 className="h-page">Frequently asked questions</h1>
      <div className="mt-14 grid gap-16">{faqs.map((g) => <section key={g.group} className="grid gap-x-20 gap-y-5 lg:grid-cols-[1fr_2fr]" aria-label={g.group}><h2 className="h-card pt-5 text-[1.5rem]!">{g.group}</h2><FaqList items={g.items} /></section>)}</div>
      <div className="mt-20 flex flex-wrap items-center justify-between gap-6 rounded-[28px] bg-sky p-8 sm:p-11"><p className="text-[1.3rem] font-semibold">Something we missed?</p><Link href="/contact/" className="btn">Ask us</Link></div></div>
  );
}
