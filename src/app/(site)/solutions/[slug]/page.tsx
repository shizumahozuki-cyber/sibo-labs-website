import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Plus } from "lucide-react";
import { getService, services } from "@/data/services";
import { getIndustry } from "@/data/industries";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/metadata";
import { PageHero } from "@/components/hero/page-hero";
import { FlowDiagram } from "@/components/sections/flow-diagram";
import { ShowcaseGrid } from "@/components/sections/showcase-grid";
import { FinalCta } from "@/components/sections/final-cta";
import { BrandObject } from "@/components/ui/brand-object";
import { ButtonLink } from "@/components/ui/button";
import { Crumb } from "@/components/ui/crumb";

/** Only slugs in the data file exist; anything else is a real 404. */
export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? pageMeta(s.name, s.line, `/solutions/${s.slug}`) : {};
}

export default async function ServicePage({ params }: PageProps<"/solutions/[slug]">) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const i = services.indexOf(s), next = services[(i + 1) % services.length];
  return (
    <>
      <PageHero crumb={<Crumb href="/solutions" label="All solutions" />} tone={i % 2 ? "green" : "blue"} title={s.headline} text={s.summary}
        actions={<><ButtonLink href={`/contact?service=${s.choice}`} arrow>Discuss your project</ButtonLink><ButtonLink href="#included" variant="ghost-dark">See what&apos;s included</ButtonLink></>}
        visual={<BrandObject name={s.object} morph eager size={560} className="w-full" />} />

      <section data-theme="light" className="section-y">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <h2 data-reveal className="display-2">Signs you need this</h2>
          <ul className="divide-y divide-ink/12 border-y border-ink/12">
            {s.signals.map((t, k) => <li key={t} data-reveal style={{ "--delay": `${k * 70}ms` } as React.CSSProperties} className="py-7 text-[1.375rem] leading-snug font-semibold tracking-[-0.015em] md:text-[1.625rem]">{t}</li>)}
          </ul>
        </div>
      </section>

      <section id="included" data-theme="light" className="section-y bg-mist">
        <div className="wrap">
          <h2 data-reveal className="display-2 max-w-[16ch]">What we build in {s.short === "AI" ? "AI" : s.short.toLowerCase()}</h2>
          <dl className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {s.offerings.map((o, k) => <div key={o.name} data-reveal style={{ "--delay": `${(k % 3) * 70}ms` } as React.CSSProperties} className="border-t-2 border-navy pt-5"><dt className="text-xl font-extrabold tracking-[-0.02em]">{o.name}</dt><dd className="mt-2 text-body">{o.detail}</dd></div>)}
          </dl>
        </div>
      </section>

      {s.slug === "websites" && <section id="showcases" data-theme="light" className="section-y"><ShowcaseGrid /></section>}

      <section className={s.slug === "websites" ? "bg-[linear-gradient(white_50%,var(--color-mist)_50%)] px-3 md:px-5" : "bg-mist px-3 md:px-5"}>
        <div data-theme="dark" className="slab night text-white">
          <div className="wrap py-18 md:py-24"><h2 data-reveal className="display-2 max-w-[18ch]">{s.flow.title}</h2><p className="mt-5 text-haze">An example, not a client project. Yours is mapped during discovery.</p><div className="mt-14"><FlowDiagram steps={s.flow.steps} /></div></div>
        </div>
      </section>

      <section data-theme="light" className="section-y bg-mist">
        <div className="wrap grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <h2 data-reveal className="display-3 font-extrabold">What you receive</h2>
            <ul className="mt-7 grid gap-4">{s.deliverables.map((d) => <li key={d} className="flex gap-3 text-lg font-semibold"><Check className="mt-1 shrink-0 text-leaf" size={22} aria-hidden />{d}</li>)}</ul>
            <div className="mt-10 rounded-card bg-white p-7 shadow-[var(--shadow-card)]"><h3 className="text-lg font-bold">Pricing</h3><p className="mt-2 text-body">{site.pricing[s.slug] ?? site.pricing.default}</p></div>
            <h3 className="mt-10 text-lg font-bold">Often used in</h3>
            <ul className="mt-3 flex flex-wrap gap-2">{s.industries.map((x) => { const ind = getIndustry(x)!; return <li key={x}><Link href={`/industries/${x}`} className="flex min-h-11 items-center rounded-full border border-ink/20 bg-white px-5 text-[0.9375rem] font-semibold transition-colors hover:border-ink">{ind.short}</Link></li>; })}</ul>
          </div>
          <div>
            <h2 data-reveal className="display-3 font-extrabold">Common questions</h2>
            <div className="mt-5 divide-y divide-ink/12">
              {s.questions.map((q) => <details key={q.q} className="group/q py-2"><summary className="flex min-h-14 list-none items-center justify-between gap-6 text-lg font-bold [&::-webkit-details-marker]:hidden">{q.q}<Plus className="shrink-0 transition-transform duration-200 ease-out group-open/q:rotate-45" aria-hidden /></summary><p className="max-w-[58ch] pb-5 text-body">{q.a}</p></details>)}
            </div>
          </div>
        </div>
      </section>

      <section data-theme="light" className="bg-white py-14">
        <Link href={`/solutions/${next.slug}`} className="wrap group flex items-center justify-between gap-6">
          <span><span className="block text-body">Next solution</span><span className="display-3 mt-1 block font-extrabold">{next.name}</span></span>
          <span className="flex items-center gap-4"><BrandObject name={next.object} size={140} className="hidden h-32 w-32 sm:block" /><ArrowRight className="arrow transition-transform duration-200 ease-out" size={34} aria-hidden /></span>
        </Link>
      </section>
      <FinalCta />
    </>
  );
}
