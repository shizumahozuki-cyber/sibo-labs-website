import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@showcases/shared/photo";
import { DrawingSet } from "@/components/drawing-set";
import { Reveal } from "@/components/reveal";
import { Wipe } from "@/components/wipe";
import { photos } from "@/data/photos";
import { findProject, nextProject, projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = findProject((await params).slug);
  return { title: p?.name, description: p?.intro };
}

export default async function ProjectPage({ params }: Props) {
  const p = findProject((await params).slug);
  if (!p) notFound();
  const next = nextProject(p.slug);
  const cover = photos[p.cover];
  return (
    <article>
      <header className="wrap grid12 items-end gap-y-6 pt-14 pb-12 md:pt-24 md:pb-16">
        <h1 className="t-page col-span-12 md:col-span-8">{p.name}</h1>
        <p className="col-span-12 text-stone md:col-span-4 md:pb-3 md:text-right">{p.type}, {p.area}<br />{p.place}</p>
      </header>

      {p.tall ? (
        <div className="wrap grid12 items-end gap-y-10">
          <Wipe priority photo={cover} drawing={photos[p.coverDrawing!]} alt={p.alt} className="col-span-12 aspect-[4/5] md:col-span-7" />
          <p className="t-lg col-span-12 max-w-[26ch] font-serif font-light md:col-span-4 md:col-start-9">{p.intro}</p>
        </div>
      ) : p.coverDrawing ? (
        <Wipe priority photo={cover} drawing={photos[p.coverDrawing]} alt={p.alt} className="aspect-[4/5] sm:aspect-[3/2] md:aspect-[16/9]" imgClass="object-[72%_60%] md:object-[50%_65%]" />
      ) : (
        <Photo priority photo={cover} alt={p.alt} className="aspect-[4/5] w-full object-cover sm:aspect-[3/2] md:aspect-[16/9]" />
      )}

      <div className="wrap grid12 gap-y-14 py-20 md:py-36">
        <dl className="col-span-12 grid grid-cols-2 content-start gap-6 md:col-span-3 md:grid-cols-1">
          {p.facts.map(([k, v]) => <div key={k}><dt className="t-note">{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <div className="col-span-12 md:col-span-8 md:col-start-5">
          {!p.tall && <p className="t-xl font-serif font-light tracking-[-0.02em]">{p.intro}</p>}
          <div className={`grid gap-6 md:max-w-[62ch] ${p.tall ? "" : "mt-12"}`}>
            {p.story.map((s) => <p key={s} className="text-[1.125rem] leading-[1.7]">{s}</p>)}
          </div>
        </div>
      </div>

      {p.drawings.length > 0 && (
        <section className="bg-bone py-20 md:py-32" aria-labelledby="sheets">
          <div className="wrap">
            <h2 id="sheets" className="t-xl">Drawings</h2>
            <DrawingSet drawings={p.drawings} className="mt-8 md:mt-10" />
          </div>
        </section>
      )}

      <section className="wrap py-20 md:py-36" aria-labelledby="materials">
        <h2 id="materials" className="t-xl">{p.materials.length === 2 ? "Two" : "Three"} materials</h2>
        <ul className={`mt-12 grid gap-10 md:gap-8 ${p.materials.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
          {p.materials.map((m, i) => (
            <Reveal as="li" key={m.name} delay={i * 0.12}>
              <Photo photo={photos[m.photo]} alt={`${m.name}, close up`} sizes="(min-width: 768px) 32vw, 100vw" className="aspect-[5/3] w-full object-cover" />
              <h3 className="t-md mt-5">{m.name}</h3>
              <p className="t-note mt-2 max-w-[38ch]">{m.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <Link href={`/projects/${next.slug}/`} className="group relative block overflow-hidden bg-ink text-white">
        <Photo photo={photos[next.cover]} alt="" className="aspect-[4/5] w-full object-cover opacity-70 transition duration-[1600ms] ease-[var(--ease-slow)] group-hover:scale-[1.02] group-hover:opacity-85 sm:aspect-[21/9]" />
        <span className="wrap absolute inset-x-0 bottom-0 pb-10 md:pb-14">
          <span className="block">Next project</span>
          <span className="t-page mt-2 block font-serif font-light tracking-[-0.022em]">{next.name}</span>
        </span>
      </Link>
    </article>
  );
}
