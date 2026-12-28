import { Check } from "lucide-react";
import { products, productStatuses } from "@/data/products";
import { pageMeta } from "@/lib/metadata";
import { PageHero } from "@/components/hero/page-hero";
import { FinalCta } from "@/components/sections/final-cta";
import { ProductGlyph, Screens, StatusRail } from "@/components/sections/product-showcase";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = pageMeta("Products", "Software products Sibo Labs is exploring, with an honest status for each one.", "/products");

const meaning: Record<(typeof productStatuses)[number], string> = {
  Concept: "We are defining the problem and testing the idea.",
  "In Development": "We are building it. It is not ready to use.",
  Beta: "Selected users can try it and give feedback.",
  Available: "Anyone can sign up or buy it.",
};

export default function Products() {
  return (
    <>
      <PageHero tone="green" title="Technology we're building." text="Alongside client work, Sibo Labs is shaping its own software products. Each one shows its real status, so you always know what exists today." />
      <div data-theme="light" className="pt-24 md:pt-32">
        {products.length === 0 && <p className="wrap lede pb-24 text-body">No products are public yet. Check back soon.</p>}
        {products.map((p, i) => (
          <section key={p.slug} id={p.slug} className="wrap scroll-mt-28 pb-24 md:pb-32">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <div data-reveal className={cn(i % 2 && "lg:order-2")}>
                <ProductGlyph product={p} className="h-16 w-16" />
                <h2 className="display-2 mt-6">{p.name}</h2><p className="mt-2 font-bold text-link">{p.category}</p>
                <p className="lede mt-5 text-body">{p.description}</p>
                <ul className="mt-6 grid gap-2.5">{p.intent.map((t) => <li key={t} className="flex gap-3"><Check size={20} className="mt-0.5 shrink-0 text-leaf" aria-hidden />{t}</li>)}</ul>
                <div className="mt-9">{p.website ? <a className="btn btn-navy" href={p.website}>Visit product site</a> : <ButtonLink href={`/contact?product=${p.slug}`} variant="navy" arrow>Join the {p.name} waitlist</ButtonLink>}</div>
              </div>
              <div data-reveal="scale" data-theme="dark" className="night rounded-[2rem] p-5 text-white md:p-8"><Screens product={p} /><div className="mt-7"><StatusRail status={p.status} /></div></div>
            </div>
          </section>
        ))}
      </div>
      <section data-theme="light" className="bg-mist py-20 md:py-28">
        <div className="wrap"><h2 className="display-3 font-extrabold">What each status means</h2>
          <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{productStatuses.map((s) => <div key={s} className="border-t-2 border-navy pt-4"><dt className="text-lg font-bold">{s}</dt><dd className="mt-1.5 text-body">{meaning[s]}</dd></div>)}</dl></div>
      </section>
      <div className="bg-white pt-3 md:pt-5"><FinalCta title="Have a problem worth a product?" text="The best product ideas start with work that nobody should still be doing by hand. Tell us about yours." primary={{ label: "Tell us about it", href: "/contact" }} secondary={{ label: "Explore solutions", href: "/solutions" }} /></div>
    </>
  );
}
