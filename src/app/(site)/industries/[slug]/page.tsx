import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { getIndustry, industries } from "@/data/industries";
import { getService } from "@/data/services";
import { pageMeta } from "@/lib/metadata";
import { PageHero } from "@/components/hero/page-hero";
import { FlowDiagram } from "@/components/sections/flow-diagram";
import { FinalCta } from "@/components/sections/final-cta";
import { BrandObject } from "@/components/ui/brand-object";
import { ButtonLink } from "@/components/ui/button";
import { Crumb } from "@/components/ui/crumb";

/** Only slugs in the data file exist; anything else is a real 404. */
export const dynamicParams = false;
export const generateStaticParams = () => industries.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const i = getIndustry((await params).slug);
  return i ? pageMeta(i.name, i.overview, `/industries/${i.slug}`) : {};
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const i = getIndustry((await params).slug);
  if (!i) notFound();
  const cta = `/contact?industry=${i.slug}`;
  return (
    <>
      <PageHero crumb={<Crumb href="/industries" label="All industries" />} tone={industries.indexOf(i) % 2 ? "green" : "blue"} title={i.headline} text={i.overview}
        actions={<ButtonLink href={cta} arrow>Request a consultation</ButtonLink>} visual={<BrandObject name={i.object} morph eager size={560} className="w-full" />} />

      <section data-theme="light" className="section-y">
        <div className="wrap">
          <h2 data-reveal className="display-2 max-w-[18ch]">Where time gets lost, and what we would do</h2>
          <ul className="mt-14 border-t border-ink/15">
            {i.challenges.map((c) => { const s = getService(c.service)!; return (
              <li key={c.problem} data-reveal className="grid items-start gap-x-12 gap-y-4 border-b border-ink/15 py-9 md:grid-cols-[1fr_1fr_auto]">
                <p className="text-[1.3125rem] leading-snug font-bold tracking-[-0.015em]">{c.problem}</p>
                <p className="lede text-body">{c.response}</p>
                <Link href={`/solutions/${s.slug}`} className="group flex min-h-12 items-center gap-2 font-bold text-link md:w-44"><BrandObject name={s.object} size={56} className="h-12 w-12" />{s.short}<ArrowRight className="arrow transition-transform duration-200" size={17} aria-hidden /></Link>
              </li>); })}
          </ul>
        </div>
      </section>

      <section className="px-3 md:px-5">
        <div data-theme="dark" className="slab night text-white"><div className="wrap py-18 md:py-24"><h2 data-reveal className="display-2">{i.workflow.title}</h2><p className="mt-5 text-haze">An example workflow, not a client case study.</p><div className="mt-14"><FlowDiagram steps={i.workflow.steps.map((s) => ({ label: s.label, detail: "", who: s.who }))} /></div></div></div>
      </section>

      <section data-theme="light" className="section-y">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
          <div><h2 data-reveal className="display-2">What this can change</h2><p className="mt-5 max-w-[44ch] text-body">Potential benefits. Actual results depend on your processes, your team and how the system is used.</p></div>
          <ul className="grid gap-x-10 sm:grid-cols-2">{i.benefits.map((b) => <li key={b} data-reveal className="flex gap-4 border-t border-ink/15 py-6 text-xl leading-snug font-bold tracking-[-0.015em]"><Check className="mt-0.5 shrink-0 text-leaf" aria-hidden />{b}</li>)}</ul>
        </div>
      </section>
      <FinalCta title="Show us how your day runs." text="A short consultation is enough to find the first process worth improving." primary={{ label: "Request a consultation", href: cta }} secondary={{ label: "Other industries", href: "/industries" }} />
    </>
  );
}
