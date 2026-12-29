import Link from "next/link";
import { Photo } from "@showcases/shared/photo";
import { Arrow } from "@/components/arrow";
import { DrawingSet } from "@/components/drawing-set";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { ServiceList } from "@/components/service-list";
import { Wipe } from "@/components/wipe";
import { photos } from "@/data/photos";
import { projects } from "@/data/projects";

const [ridge, court, barn, arcade, library] = projects;

export default function Home() {
  return (
    <>
      <section className="relative flex flex-col lg:block lg:h-[calc(100svh-40px)] lg:max-h-[1000px] lg:min-h-[540px]">
        <div className="wrap z-10 pt-28 pb-10 md:pt-36 md:pb-14 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-0 lg:pt-[clamp(112px,20svh,230px)]">
          <h1 className="t-hero">Timeless spaces.<br />Modern living.</h1>
          <p className="mt-6 max-w-[25ch] text-[1.125rem] leading-relaxed">Architecture and interior design for a more beautiful tomorrow.</p>
          <Link href="/projects/" className="btn mt-8 lg:pointer-events-auto">Explore projects <Arrow /></Link>
        </div>
        <Wipe intro priority photo={photos.ridge} drawing={photos["ridge-drawing"]} alt={ridge.alt} className="aspect-[4/5] sm:aspect-[3/2] lg:absolute! lg:inset-0 lg:aspect-auto" imgClass="object-[82%_60%] lg:object-[40%_52%]" controlsClass="right-5 bottom-5 md:right-[clamp(20px,4.4vw,72px)] md:bottom-9">
          <p className="absolute bottom-9 left-[clamp(20px,4.4vw,72px)] z-10 hidden text-[0.9375rem] text-white transition-colors duration-500 [text-shadow:0_0_14px_rgb(30_26_20/0.55)] group-data-paper/wipe:text-ink group-data-paper/wipe:[text-shadow:none] md:block" aria-hidden="true">Ridge House, Halden Ridge</p>
        </Wipe>
      </section>

      <section className="wrap grid12 gap-y-10 py-24 md:py-44">
        <Reveal className="col-span-12 md:col-span-9 lg:col-span-8 lg:col-start-4">
          <p className="t-xl font-serif font-light tracking-[-0.02em]">We design houses, courts and rooms that stay useful for a long time, and we keep the list of materials short enough to remember.</p>
        </Reveal>
        <dl className="col-span-12 grid gap-6 sm:grid-cols-3 lg:col-span-8 lg:col-start-4">
          {[["Since 2011", "Based in Port Alda, building wherever the site is interesting."], ["Eleven people", "Architects, two joiners and one very patient model maker."], ["Four houses a year", "So a partner can stay with each one from start to finish."]].map(([t, d]) => (
            <div key={t}><dt className="font-medium">{t}</dt><dd className="t-note mt-1 max-w-[30ch]">{d}</dd></div>
          ))}
        </dl>
      </section>

      <section className="wrap pb-24 md:pb-44" aria-labelledby="work">
        <div className="grid12 items-end gap-y-6">
          <h2 id="work" className="t-xl col-span-12 md:col-span-8">Selected work</h2>
          <p className="col-span-12 md:col-span-4 md:text-right"><Link href="/projects/" className="rule-link">All {projects.length} projects</Link></p>
        </div>
        <div className="grid12 mt-12 gap-y-16 md:mt-16 md:gap-y-0">
          <Reveal kind="uncover" className="col-span-12 md:col-span-9"><ProjectCard project={court} sizes="(min-width: 768px) 72vw, 100vw" /></Reveal>
          <Reveal kind="uncover" className="col-span-10 md:col-span-4 md:col-start-2 md:mt-36"><ProjectCard project={arcade} ratio="aspect-[4/5]" sizes="(min-width: 768px) 32vw, 84vw" /></Reveal>
          <Reveal kind="uncover" className="col-span-12 md:col-span-6 md:col-start-7 md:mt-72"><ProjectCard project={barn} /></Reveal>
          <Reveal kind="uncover" className="col-span-12 md:col-span-8 md:col-start-4 md:mt-36"><ProjectCard project={library} sizes="(min-width: 768px) 64vw, 100vw" /></Reveal>
        </div>
      </section>

      <section className="bg-bone py-24 md:py-40" aria-labelledby="drawings">
        <div className="wrap grid12 gap-y-14">
          <div className="col-span-12 lg:col-span-4">
            <h2 id="drawings" className="t-xl max-w-[12ch]">We draw until there is nothing left to take away.</h2>
            <p className="mt-7 max-w-[38ch] text-stone">Every line has to earn its place, on paper first, where changing your mind is free. These are the working drawings for Ridge House, at the size the builders used them.</p>
            <p className="mt-8"><Link href="/projects/ridge-house/" className="rule-link">See the finished house</Link></p>
          </div>
          <DrawingSet drawings={ridge.drawings} className="col-span-12 lg:col-span-8 lg:pl-10" />
        </div>
      </section>

      <section className="wrap py-24 md:py-44" aria-labelledby="services">
        <h2 id="services" className="t-xl">What we do</h2>
        <ServiceList />
      </section>

      <section className="wrap pb-24 md:pb-44">
        <div className="grid12 items-end gap-y-12">
          <Reveal kind="uncover" className="col-span-9 md:col-span-5">
            <Photo photo={photos.stair} alt="Concrete stair rising along a board-marked wall under a round skylight" sizes="(min-width: 768px) 40vw, 75vw" className="aspect-[4/5] w-full object-cover" />
          </Reveal>
          <div className="col-span-12 md:col-span-6 md:col-start-7">
            <h2 className="t-page max-w-[9ch]">Tell us about your site.</h2>
            <p className="mt-7 max-w-[42ch] text-[1.125rem] text-stone">A photograph and two sentences are enough to begin. A partner reads every message and answers within three working days.</p>
            <Link href="/contact/" className="btn mt-9">Start a conversation <Arrow /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
