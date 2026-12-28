import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { pageMeta } from "@/lib/metadata";
import { PageHero } from "@/components/hero/page-hero";
import { FinalCta } from "@/components/sections/final-cta";
import { BrandObject } from "@/components/ui/brand-object";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = pageMeta("Solutions", "Websites, custom software, AI, automation, business systems and ongoing support from Sibo Labs.", "/solutions");

export default function Solutions() {
  return (
    <>
      <PageHero title="Everything your business needs to evolve." text="Six areas of work that connect. Start with the problem that costs you the most time, and add the rest when it makes sense."
        actions={<ButtonLink href="/contact" arrow>Start a Project</ButtonLink>}
        visual={<div className="grid grid-cols-3 gap-1" aria-hidden>{services.map((s, i) => <div key={s.slug} className={cn("float", i % 2 && "translate-y-6")} style={{ animationDelay: `${-i * 0.9}s` }}><BrandObject name={s.object} size={180} eager /></div>)}</div>} />
      <section data-theme="light" className="section-y">
        <ul className="wrap grid gap-20 md:gap-28">
          {services.map((s, i) => (
            <li key={s.slug} className="group grid items-center gap-8 md:grid-cols-2 md:gap-16">
              <Link href={`/solutions/${s.slug}`} tabIndex={-1} aria-hidden className={cn("grid place-items-center rounded-[2rem] py-6", i % 2 ? "bg-[#e6f8df] md:order-2" : "bg-[#e1edff]")} data-reveal="scale">
                <BrandObject name={s.object} morph size={460} className="w-[min(80%,24rem)] transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
              </Link>
              <div data-reveal>
                <h2 className="display-3 font-extrabold md:text-[2.5rem]">{s.name}</h2>
                <p className="lede mt-4 text-body">{s.line}</p>
                <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">{s.offerings.map((o) => <li key={o.name} className="border-t border-ink/12 pt-2.5 font-semibold">{o.name}</li>)}</ul>
                <Link href={`/solutions/${s.slug}`} className="link-arrow mt-8 text-link">Learn more<span className="sr-only"> about {s.name}</span><ArrowRight className="arrow" size={18} aria-hidden /></Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <FinalCta title="Not sure which one you need?" text="Describe the problem in plain words. We will suggest where to start, even if the answer is small." primary={{ label: "Describe your problem", href: "/contact" }} secondary={{ label: "See industries", href: "/industries" }} />
    </>
  );
}
