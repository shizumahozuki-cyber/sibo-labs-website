import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries, otherIndustry } from "@/data/industries";
import { pageMeta } from "@/lib/metadata";
import { PageHero } from "@/components/hero/page-hero";
import { FinalCta } from "@/components/sections/final-cta";
import { BrandObject } from "@/components/ui/brand-object";
import { cn } from "@/lib/utils";

export const metadata = pageMeta("Industries", "How Sibo Labs applies software, AI and automation in healthcare, real estate, professional services, retail and hospitality.", "/industries");

export default function Industries() {
  return (
    <>
      <PageHero title="Built around real business challenges." text="Every industry loses time in its own way. Choose yours to see the bottlenecks we look for and how a better workflow could run." />
      <section data-theme="light" className="section-y">
        <ul className="wrap grid gap-5 md:grid-cols-6">
          {industries.map((i, k) => (
            <li key={i.slug} data-reveal style={{ "--delay": `${(k % 3) * 70}ms` } as React.CSSProperties} className={cn("group", k < 2 ? "md:col-span-3" : "md:col-span-2")}>
              <Link href={`/industries/${i.slug}`} data-theme-card className={cn("flex h-full flex-col justify-between overflow-hidden rounded-[2rem] p-7 transition-shadow duration-300 hover:shadow-[var(--shadow-lift)] md:p-9", k < 2 ? "night min-h-[27rem] text-white" : k === 3 ? "bg-[#e6f8df]" : "bg-[#e1edff]")}>
                <BrandObject name={i.object} morph size={k < 2 ? 380 : 260} className={cn("mx-auto transition-transform duration-500 ease-out group-hover:-translate-y-2", k < 2 ? "-mt-3 w-72" : "w-52")} />
                <span className="mt-4 block"><h2 className="text-[1.625rem] font-extrabold">{i.name}</h2><span className={cn("mt-2 block", k < 2 ? "text-haze" : "text-[#42526b]")}>{i.line}</span></span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="wrap mt-5">
          <Link href={otherIndustry.href} className="group flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-ink/15 p-7 transition-colors hover:border-ink md:flex-row md:items-center md:px-9 md:py-5">
            <span className="flex items-center gap-6"><BrandObject name="other" size={120} className="h-24 w-24" /><span><h2 className="text-[1.625rem] font-extrabold">Another industry?</h2><span className="mt-1 block text-body">{otherIndustry.line}</span></span></span>
            <span className="flex items-center gap-2 font-bold text-link">Tell us about yours<ArrowRight className="arrow transition-transform duration-200" size={18} aria-hidden /></span>
          </Link>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
