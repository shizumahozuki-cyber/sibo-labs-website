import { CalendarClock, Clock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@showcases/shared/photo";
import { BookService } from "@/components/book-service";
import { FaqList } from "@/components/faq-list";
import { findService, services } from "@/data/clinic";
import { photos } from "@/data/photos";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> { const s = findService((await params).slug); return { title: s?.name, description: s?.what }; }

export default async function ServicePage({ params }: Props) {
  const s = findService((await params).slug);
  if (!s) notFound();
  return (
    <>
      <section className="bg-sky"><div className="wrap grid items-center gap-x-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="pt-10 lg:py-20">
          <nav aria-label="Breadcrumb"><Link href="/services/" className="more">All services</Link></nav>
          <h1 className="h-page mt-4">{s.name}</h1><p className="lead mt-4">{s.line}</p>
          <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-2 font-medium"><li className="flex items-center gap-2"><Clock className="size-5 text-blue" aria-hidden="true" />{s.time}</li><li className="flex items-center gap-2"><CalendarClock className="size-5 text-blue" aria-hidden="true" />{s.visits}</li></ul>
          <div className="mt-8"><BookService service={s.slug}>Book this visit</BookService></div>
        </div>
        <Photo priority photo={photos[s.photo]} alt={s.alt} sizes="(min-width: 1024px) 40vw, 80vw" className="mx-auto w-full max-w-[460px] object-contain" />
      </div></section>
      <section className="section wrap grid gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-24">
        <div>
          <h2 className="h-sec">What it is</h2><p className="lead mt-4">{s.what}</p>
          <h2 className="h-sec mt-14">What happens</h2>
          <ol className="mt-6">{s.steps.map((x, i) => <li key={x.name} className="grid grid-cols-[44px_1fr] gap-x-4 pb-7 last:pb-0"><span className="relative grid justify-items-center"><span className="z-10 grid size-9 place-items-center rounded-full bg-blue font-semibold text-white">{i + 1}</span>{i < s.steps.length - 1 && <span className="absolute top-9 -bottom-7 w-0.5 bg-line" />}</span><div><h3 className="h-card pt-1">{x.name}</h3><p className="mt-1 text-slate">{x.text}</p></div></li>)}</ol>
        </div>
        <div className="grid content-start gap-5">
          <div className="rounded-card bg-mist p-7"><h2 className="h-card">Worth a visit when</h2><ul className="mt-4 grid list-disc gap-2.5 pl-5 marker:text-blue">{s.when.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div className="rounded-card bg-mist p-7"><h2 className="h-card">Afterwards</h2><ul className="mt-4 grid list-disc gap-2.5 pl-5 marker:text-blue">{s.after.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <p className="px-1 text-[0.9875rem] text-slate">This is general information. Your dentist will advise you after an examination.</p>
        </div>
      </section>
      <section className="wrap pb-20 lg:pb-28"><h2 className="h-sec mb-6">Common questions</h2><FaqList items={s.questions} />
        <h2 className="h-card mt-16">Other services</h2><ul className="mt-4 flex flex-wrap gap-2.5">{services.filter((o) => o.slug !== s.slug).map((o) => <li key={o.slug}><Link href={`/services/${o.slug}/`} className="pick font-medium">{o.name}</Link></li>)}</ul></section>
    </>
  );
}
