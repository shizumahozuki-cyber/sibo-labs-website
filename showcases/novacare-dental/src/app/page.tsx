import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Photo } from "@showcases/shared/photo";
import { ClinicMap } from "@/components/clinic-map";
import { DentistCard } from "@/components/dentist-card";
import { FaqList } from "@/components/faq-list";
import { QuickBook } from "@/components/quick-book";
import { ServiceCard } from "@/components/service-card";
import { ToothMap } from "@/components/tooth-map";
import { clinic, dentists, faqs, services } from "@/data/clinic";
import { photos } from "@/data/photos";

const visit = [
  ["You arrive", "A short form if it is your first time, water or tea, and a seat by the window."],
  ["We talk first", "Sitting up, at eye level. You say what matters, we say what we would look at."],
  ["We show you", "What we find goes on a screen, in plain words, before anything is decided."],
  ["You choose", "A written estimate and the options, including waiting. Take it home if you like."],
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-mist">
        <div className="wrap grid items-center gap-y-10 pt-12 pb-16 lg:min-h-[min(680px,calc(100svh-126px))] lg:grid-cols-[1fr_1.2fr] lg:py-[clamp(24px,6svh,56px)]">
          <div className="relative z-10 lg:pr-6">
            <h1 className="h-hero">Healthy smiles.<br />Brighter lives.</h1>
            <p className="lead mt-5 max-w-[38ch]!">Modern dental care for the whole family, explained clearly and done gently.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link href="/appointment/" className="btn">Book appointment</Link><Link href="/services/" className="btn btn-white">See our services</Link></div>
            <ul className="mt-10 grid gap-2.5 font-medium lg:mt-[clamp(20px,5svh,40px)]">
              <li className="flex items-center gap-3"><Phone className="size-5 text-blue" aria-hidden="true" />{clinic.phone}</li>
              <li className="flex items-center gap-3"><Clock className="size-5 text-blue" aria-hidden="true" />Open Monday to Saturday</li>
              <li className="flex items-center gap-3"><MapPin className="size-5 text-blue" aria-hidden="true" />{clinic.address.join(", ")}</li>
            </ul>
          </div>
          <div className="relative lg:static">
            <Photo priority photo={photos.room} alt="Bright treatment room with a blue dental chair, oak cabinets and tall windows onto trees" sizes="(min-width: 1024px) 66vw, 100vw" className="h-[320px] w-full rounded-[28px] object-cover sm:h-[420px] object-[26%_50%] lg:absolute lg:inset-y-0 lg:right-0 lg:left-[max(44%,calc(50%-90px))] lg:h-full lg:w-[min(56%,calc(50%+90px))] lg:rounded-none lg:rounded-l-[56px] lg:object-[20%_50%]" />
            <div className="relative z-10 mx-3 -mt-14 sm:mx-auto sm:max-w-[400px] lg:mt-[clamp(72px,calc(100svh-600px),236px)] lg:mr-0 lg:ml-auto lg:max-w-[340px]"><QuickBook /></div>
          </div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="services">
        <div className="flex flex-wrap items-end justify-between gap-5"><h2 id="services" className="h-sec max-w-[18ch]">Care for every stage of life</h2><Link href="/services/" className="more">All services and what to expect</Link></div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{services.map((s) => <li key={s.slug}><ServiceCard service={s} /></li>)}</ul>
      </section>

      <section className="wrap" aria-labelledby="where"><ToothMap /></section>

      <section className="section wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20" aria-labelledby="clinic">
        <Photo photo={photos.reception} alt="Reception with a curved oak desk, slatted wall and a blue sofa by the window" sizes="(min-width: 1024px) 46vw, 100vw" className="aspect-[4/3] w-full rounded-[28px] object-cover" />
        <div>
          <h2 id="clinic" className="h-sec max-w-[17ch]">A clinic that does not feel like one</h2>
          <p className="lead mt-5">We built the rooms around the thing people told us they missed elsewhere: time. Appointments are longer than they need to be, so nobody has to hurry, including us.</p>
          <ul className="mt-7 grid gap-3">{["Every treatment room has daylight and a view of trees", "Estimates in writing before treatment begins", "Step-free access, a lift and a quiet room"].map((x) => <li key={x} className="flex gap-3"><svg viewBox="0 0 24 24" className="mt-0.5 size-6 shrink-0 text-blue" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{x}</li>)}</ul>
          <Link href="/about/" className="btn btn-soft mt-8">About the clinic</Link>
        </div>
      </section>

      <section className="bg-navy text-white" aria-labelledby="visit">
        <div className="section wrap">
          <div className="grid gap-5 lg:grid-cols-2 lg:items-end"><h2 id="visit" className="h-sec max-w-[16ch]">Your first visit, step by step</h2><p className="max-w-[52ch] text-[1.15rem] text-[#c8d6ea]">Most people feel better once they know what will happen. So here is what will happen.</p></div>
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {visit.map(([t, d], i) => (
              <li key={t} className="relative border-t-2 border-[#4c8fe6] pt-6 before:absolute before:-top-[9px] before:left-0 before:size-4 before:rounded-full before:bg-[#8fc0ff]">
                <h3 className="h-card"><span className="sr-only">Step {i + 1}: </span>{t}</h3><p className="mt-2 text-[#c8d6ea]">{d}</p>
              </li>
            ))}
          </ol>
          <Link href="/patients/" className="btn btn-white mt-12">Read the patient guide</Link>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="dentists">
        <div className="flex flex-wrap items-end justify-between gap-5"><h2 id="dentists" className="h-sec">Meet your dentists</h2><Link href="/dentists/" className="more">Who works on which days</Link></div>
        <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">{dentists.map((d) => <li key={d.id}><DentistCard dentist={d} /></li>)}</ul>
      </section>

      <section className="bg-mist" aria-labelledby="questions">
        <div className="section wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <div><h2 id="questions" className="h-sec max-w-[12ch]">Questions people ask first</h2><Link href="/faqs/" className="more mt-5 inline-block">All questions</Link></div>
          <FaqList items={[faqs[0].items[2], faqs[1].items[0], faqs[2].items[0], faqs[3].items[0]]} />
        </div>
      </section>

      <section className="section wrap" aria-labelledby="find">
        <div className="grid overflow-hidden rounded-[28px] border border-line lg:grid-cols-[1fr_1.4fr]">
          <div className="p-7 sm:p-11">
            <h2 id="find" className="h-sec">Find us</h2>
            <address className="mt-5 not-italic">{clinic.address.map((a) => <span key={a} className="block">{a}</span>)}<span className="mt-3 block">{clinic.phone}</span><span className="block">{clinic.email}</span></address>
            <dl className="mt-6 grid grid-cols-[1fr_auto] gap-x-8 gap-y-1.5">{clinic.hours.map(([d, h]) => <div key={d} className="contents"><dt className="text-slate">{d}</dt><dd className="font-medium tabular-nums">{h}</dd></div>)}</dl>
            <Link href="/appointment/" className="btn mt-8">Book appointment <ArrowRight className="size-5" aria-hidden="true" /></Link>
          </div>
          <ClinicMap className="h-full min-h-[320px] w-full object-cover" />
        </div>
      </section>
    </>
  );
}
