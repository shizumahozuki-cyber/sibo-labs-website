import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Plus } from "lucide-react";
import { getProduct, products } from "@/data/products";
import { services } from "@/data/services";
import { pageMeta } from "@/lib/metadata";
import { PageHero } from "@/components/hero/page-hero";
import { FinalCta } from "@/components/sections/final-cta";
import { ProductGlyph, Screens, StatusRail } from "@/components/sections/product-showcase";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { Crumb } from "@/components/ui/crumb";

/** Only slugs in the data file exist; anything else is a real 404. */
export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? pageMeta(`${p.name}: ${p.category}`, p.page.summary, `/products/${p.slug}`) : {};
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const { page } = p, i = products.indexOf(p), next = products[(i + 1) % products.length];
  const idea = p.status === "Concept", ready = p.status === "Available";
  const service = services.find((s) => s.slug === page.service.slug)!;
  const waitlist = p.website ? { label: "Visit product site", href: p.website } : { label: "Join the waitlist", href: `/contact?product=${p.slug}` };
  return (
    <>
      <PageHero crumb={<><Crumb href="/products" label="All products" /><p className="mb-5 flex items-center gap-3.5"><ProductGlyph product={p} className="h-12 w-12" /><span className="grid leading-tight"><span className="text-xl font-extrabold">{p.name}</span><span className="text-[0.9375rem] font-semibold text-growth">{p.status}</span></span></p></>}
        tone={i % 2 ? "green" : "blue"} title={page.headline} text={page.summary}
        actions={<><ButtonLink href={waitlist.href} arrow>{waitlist.label}</ButtonLink><ButtonLink href="#how" variant="ghost-dark">{idea ? "See how it would work" : ready ? "See how it works" : "See what we are building"}</ButtonLink></>}
        visual={<Screens product={p} />} />

      <section data-theme="light" className="section-y">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <h2 data-reveal className="display-2">{page.problem.title}</h2>
          <ul className="divide-y divide-ink/12 border-y border-ink/12">{page.problem.signals.map((t, k) => <li key={t} data-reveal style={{ "--delay": `${k * 70}ms` } as React.CSSProperties} className="py-7 text-[1.375rem] leading-snug font-semibold tracking-[-0.015em] md:text-[1.625rem]">{t}</li>)}</ul>
        </div>
      </section>

      <section id="how" className="px-3 md:px-5">
        <div data-theme="dark" className="slab night text-white">
          <div className="wrap py-18 md:py-24">
            <h2 data-reveal className="display-2 max-w-[16ch]">{ready ? "How it works" : idea ? "How it would work" : "How it is meant to work"}</h2>
            <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">{page.steps.map((s, k) => <li key={s.name} data-reveal style={{ "--delay": `${k * 80}ms` } as React.CSSProperties} className="border-t border-white/20 pt-6"><span aria-hidden className="text-[2.75rem] leading-none font-extrabold tracking-[-0.04em] text-growth">{k + 1}</span><h3 className="mt-5 text-[1.375rem] font-extrabold">{s.name}</h3><p className="mt-2.5 text-haze">{s.text}</p></li>)}</ol>
          </div>
        </div>
      </section>

      <section data-theme="light" className="section-y">
        <div className="wrap grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <h2 data-reveal className="display-3 font-extrabold">Where it stands today</h2>
            <div data-theme="dark" className="mt-7 rounded-card bg-navy p-7 text-white"><StatusRail status={p.status} /></div>
            <p className="mt-6 text-lg text-body">{page.today}</p>
            <h3 className="mt-12 text-xl font-extrabold">Who it is for</h3>
            <ul className="mt-5 grid gap-3">{page.audience.map((t) => <li key={t} className="flex gap-3"><Check size={21} className="mt-0.5 shrink-0 text-leaf" aria-hidden />{t}</li>)}</ul>
          </div>
          <div>
            <h2 data-reveal className="display-3 font-extrabold">Common questions</h2>
            <div className="mt-5 divide-y divide-ink/12">{page.questions.map((q) => <details key={q.q} className="group/q py-2"><summary className="flex min-h-14 list-none items-center justify-between gap-6 text-lg font-bold [&::-webkit-details-marker]:hidden">{q.q}<Plus className="shrink-0 transition-transform duration-200 ease-out group-open/q:rotate-45" aria-hidden /></summary><p className="max-w-[58ch] pb-5 text-body">{q.a}</p></details>)}</div>
            <div className="mt-10 rounded-card bg-mist p-7"><h3 className="text-xl font-extrabold">Need something now?</h3><p className="mt-2 mb-4 text-body">{page.service.text}</p><TextLink href={`/solutions/${service.slug}`} className="text-link">{service.name}</TextLink></div>
          </div>
        </div>
      </section>

      <section data-theme="light" className="border-t border-ink/12 bg-white py-14">
        <Link href={`/products/${next.slug}`} className="wrap group flex items-center justify-between gap-6">
          <span><span className="block text-body">Next product</span><span className="display-3 mt-1 block font-extrabold">{next.name}</span></span>
          <span className="flex items-center gap-6"><ProductGlyph product={next} className="hidden h-20 w-20 sm:grid" /><ArrowRight className="arrow transition-transform duration-200 ease-out" size={34} aria-hidden /></span>
        </Link>
      </section>
      <FinalCta title={ready ? `Start with ${p.name}.` : `Hear about ${p.name} first.`} text={ready ? page.summary : "Join the waitlist and tell us what you need most. It is free, and it helps us build the right thing."} primary={waitlist} secondary={{ label: "All products", href: "/products" }} />
    </>
  );
}
