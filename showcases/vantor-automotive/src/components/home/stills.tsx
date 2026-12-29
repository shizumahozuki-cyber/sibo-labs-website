import Link from "next/link";
import { Photo } from "@showcases/shared/photo";
import { chapters } from "@/data/film";
import { photos } from "@/data/photos";

/** The film as a series of frames, for browsers without WebGL and for people who prefer less motion. */
export function Stills() {
  return (
    <>
      <section className="relative h-svh min-h-[560px] overflow-hidden"><Photo photo={photos.hero} alt="Dark blue Vantor ONE under a pavilion of glowing concrete ribbons" priority sizes="(max-width: 767px) 180vw, 100vw" className="absolute inset-0 size-full object-cover object-[72%_50%]" /><div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/.5),transparent_30%,rgb(0_0_0/.75))]" /><div className="wrap absolute inset-x-0 bottom-0 pb-14"><h1 className="t-hero max-w-[9ch]">Drive the Future</h1><p className="t-lead mt-5 max-w-[34ch]">Next-generation electric performance in a stunning new form.</p><div className="mt-7 flex flex-wrap gap-3"><Link href="/vehicles/" className="btn">Explore models</Link><Link href="/contact/" className="btn btn-line">Reserve yours</Link></div></div></section>
      {chapters.map((c, i) => <section key={c.id} className="relative flex min-h-[78svh] items-end overflow-hidden bg-black md:items-center"><Photo photo={photos[c.photo]} alt={c.alt} sizes="(max-width: 767px) 180vw, 100vw" className={`absolute inset-0 size-full object-cover ${c.photo === "top" ? "md:object-contain md:object-right" : ""}`} /><div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(0_0_0/.82),rgb(0_0_0/.2)_60%,transparent)]" /><div className="wrap relative py-14"><h2 className="t-big max-w-[11ch]">{c.title}</h2><p className="t-lead mt-5 max-w-[34ch]">{c.text}</p></div><span className="sr-only">Frame {i + 1}</span></section>)}
    </>
  );
}
