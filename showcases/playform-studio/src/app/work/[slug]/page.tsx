import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectArt } from "@/components/art";
import { Toy } from "@/components/toys";
import { findWork, nextWork, works } from "@/data/work";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => works.map((w) => ({ slug: w.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> { const w = findWork((await params).slug); return { title: w?.name, description: w?.line }; }

const frame: Record<string, string> = { "sunday-radio": "50%", kiosko: "999px 999px 40px 40px", "bad-weather": "0", moth: "50% 50% 0 0 / 36% 36% 0 0", "odd-jobs": "28% 0 28% 0", tangle: "42% 58% 55% 45% / 50% 40% 60% 50%" };
const bare = ["moth", "tangle"];

export default async function Case({ params }: Props) {
  const w = findWork((await params).slug); if (!w) notFound();
  const n = nextWork(w.slug); const light = (c: string) => ["#6d2bff", "#0c0a12"].includes(c);
  return (
    <article style={{ background: w.bg, color: w.fg }}>
      <header className="wrap relative overflow-hidden pt-36 pb-14 md:min-h-[min(calc(43vw_+_170px),930px)] md:pt-44 md:pb-24">
        <h1 className="mega relative z-10 max-w-[6ch] md:text-[clamp(4rem,12.2vw,15rem)]">{w.name}</h1>
        <p className="small-d relative z-10 mt-7 max-w-[22ch] font-display md:mt-9">{w.line}</p>
        <p className="relative z-10 mt-5 text-xl font-bold">{w.kind}, {w.year}</p>
        <div className="mx-auto mt-10 aspect-square w-full max-w-[620px] overflow-hidden md:absolute md:top-[118px] md:right-[3vw] md:mt-0 md:w-[43vw] md:max-w-[760px]" style={{ borderRadius: frame[w.slug], transform: `rotate(${w.spot.r * 0.7}deg)`, background: w.bg }}><ProjectArt work={w} sizes="(min-width: 768px) 43vw, 94vw" priority /></div>
      </header>
      <div className="wrap grid gap-12 pt-6 pb-20 md:grid-cols-12 md:gap-y-16 md:pb-32">
        <section className="md:col-span-5"><h2 className="brush text-4xl md:text-5xl">They asked</h2><p className="mt-3 text-[clamp(1.25rem,1.8vw,1.75rem)] leading-snug">{w.brief}</p></section>
        <section className="md:col-span-6 md:col-start-7 md:mt-24"><h2 className="brush text-4xl md:text-5xl">We thought</h2><p className="mt-3 text-[clamp(1.25rem,1.8vw,1.75rem)] leading-snug">{w.idea}</p></section>
      </div>
      <section aria-label={`Play with ${w.name}`} className={`wrap overflow-hidden ${bare.includes(w.slug) ? "" : "py-16 md:py-28"}`} style={{ background: bare.includes(w.slug) ? undefined : w.slug === "odd-jobs" ? "#0c1c78" : w.pop2 === "#6d2bff" ? "#fff3d6" : w.slug === "bad-weather" ? "#0c0a12" : w.pop2, color: w.slug === "odd-jobs" || w.slug === "bad-weather" ? "#fff" : bare.includes(w.slug) ? undefined : "#200512", "--thumb": w.pop } as React.CSSProperties}><Toy slug={w.slug} /></section>
      <section className="wrap py-20 md:py-32">
        <h2 className="brush text-4xl md:text-5xl">What came out</h2>
        <ul className="mt-6">{w.made.map((m, i) => <li key={m} className="made border-t-[5px] border-current py-4 last:border-b-[5px] md:py-5" style={{ "--c": i % 2 ? w.pop2 : w.pop } as React.CSSProperties}><span className="mid font-display">{m}</span></li>)}</ul>
        <p className="mt-12 max-w-[30ch] text-[clamp(1.4rem,2.6vw,2.6rem)] leading-tight font-bold md:mt-20 md:ml-auto">{w.result}</p>
      </section>
      <Link href={`/work/${n.slug}/`} className="next group relative block overflow-hidden" style={{ background: n.bg, color: n.fg }}><span className="wrap relative z-10 flex flex-col justify-center gap-2 py-20 md:min-h-[480px]"><span className="brush text-4xl md:text-5xl">Next up</span><span className="big font-display transition-transform duration-500 [transition-timing-function:var(--ease-pop)] group-hover:translate-x-6">{n.name}</span></span><span className="absolute top-1/2 right-[-8%] hidden aspect-square w-[40vw] -translate-y-1/2 rotate-6 overflow-hidden transition-transform duration-700 [transition-timing-function:var(--ease-pop)] group-hover:-translate-x-10 group-hover:rotate-0 md:block" style={{ borderRadius: frame[n.slug], outlineColor: light(n.pop) ? "#fff" : undefined }}><ProjectArt work={n} sizes="40vw" /></span></Link>
    </article>
  );
}
