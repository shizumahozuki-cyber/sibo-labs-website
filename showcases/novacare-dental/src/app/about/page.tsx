import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@showcases/shared/photo";
import { photos } from "@/data/photos";

export const metadata: Metadata = { title: "About the clinic", description: "How Novacare Dental works and why." };

const promises = [
  ["We explain before we begin", "You see what we see, and hear what it means, in words you would use yourself."],
  ["We say when nothing needs doing", "A good check-up often ends with a handshake and a date for next time."],
  ["We write the cost down", "An estimate comes before treatment. If the plan changes, we stop and ask."],
  ["We stop when you raise a hand", "Every time, straight away, no reason needed."],
];

export default function About() {
  return (
    <>
      <section className="bg-mist"><div className="wrap grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20"><div><h1 className="h-page">Dentistry with the hurry taken out</h1><p className="lead mt-5">Novacare opened with four chairs and one rule: nobody should leave with a question they were too polite to ask.</p></div><Photo priority photo={photos.reception} alt="Reception with a curved oak desk and a blue sofa by the window" sizes="(min-width: 1024px) 46vw, 100vw" className="aspect-[4/3] w-full rounded-[28px] object-cover" /></div></section>
      <section className="section wrap" aria-labelledby="promises"><h2 id="promises" className="h-sec">Four things you can hold us to</h2><dl className="mt-10 grid gap-x-16 md:grid-cols-2">{promises.map(([t, d]) => <div key={t} className="border-t border-line py-7"><dt className="h-card font-semibold">{t}</dt><dd className="mt-2 max-w-[48ch] text-slate">{d}</dd></div>)}</dl></section>
      <section className="bg-sky"><div className="section wrap grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20"><Photo photo={photos.tray} alt="Dental mirror, probe and tweezers laid out on a clean tray" sizes="(min-width: 1024px) 52vw, 100vw" className="aspect-[4/3] w-full rounded-[28px] object-cover" /><div><h2 className="h-sec">Clean, and easy to check</h2><p className="lead mt-5">Instruments are washed, sterilised and sealed after every patient, then opened in front of you. The sterilising room has a window onto the corridor so you can look in.</p><p className="mt-5 text-slate">On a real clinic&rsquo;s website, registrations and inspection reports would be linked here. This clinic is fictional, so none are shown.</p></div></div></section>
      <section className="section wrap grid items-center gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20"><div><h2 className="h-sec">Daylight in every room</h2><p className="lead mt-5">You spend most of a dental visit looking up or out. We gave you something better to look at than a ceiling tile.</p><div className="mt-8 flex flex-wrap gap-3"><Link href="/dentists/" className="btn">Meet the dentists</Link><Link href="/contact/" className="btn btn-soft">Visit us</Link></div></div><Photo photo={photos.room} alt="Treatment room with a blue chair and tall windows onto trees" sizes="(min-width: 1024px) 52vw, 100vw" className="aspect-[4/3] w-full rounded-[28px] object-cover" /></section>
    </>
  );
}
