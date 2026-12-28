import Image from "next/image";
import Link from "next/link";
import { Cpu, CodeXml, Zap, TrendingUp } from "lucide-react";
import { Words } from "@/components/animations/words";
import { PauseOffscreen } from "@/components/animations/pause-offscreen";
import { SiboStage } from "@/components/mascot/sibo-stage";
import { ButtonLink } from "@/components/ui/button";

const capabilities = [
  { icon: Cpu, name: "AI", note: "Answers and assists", href: "/solutions/ai", tint: "text-electric" },
  { icon: CodeXml, name: "Software", note: "Built around your work", href: "/solutions/software", tint: "text-growth" },
  { icon: Zap, name: "Automation", note: "Routine work, handled", href: "/solutions/automation", tint: "text-growth" },
  { icon: TrendingUp, name: "Business systems", note: "One clear picture", href: "/solutions/systems", tint: "text-electric" },
];

export function HomeHero() {
  return (
    <section data-theme="dark" data-section="top" id="top" className="relative isolate overflow-hidden rounded-b-[2rem] bg-navy text-white md:rounded-b-[3rem]">
      <PauseOffscreen>
        <div aria-hidden className="absolute inset-0 -z-20 bg-[radial-gradient(60rem_40rem_at_78%_58%,#154a8f_0%,#0d2a50_38%,transparent_70%)]" />
        <div aria-hidden className="drift absolute top-[8%] right-[-10%] -z-20 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(121_230_90/0.13),transparent)]" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 [mask-image:linear-gradient(#000_55%,transparent_98%)]">
          <Image src="/images/globe.webp" alt="" width={2000} height={750} sizes="(width < 64rem) 180vw, 1500px" loading="eager" className="ml-[-42%] w-[185%] max-w-none md:ml-[2%] md:w-[112%] lg:ml-[14%] lg:w-[min(104%,96rem)]" />
        </div>
        <div className="wrap grid items-center pt-28 md:pt-32 lg:min-h-[min(50rem,100svh)] lg:grid-cols-[1.02fr_1fr] lg:pt-24">
          <div className="relative z-10 lg:pb-16">
            <h1 className="display-1">
              <Words text="Build smarter." className="block" />
              <Words text="Grow beyond." start={2} className="block text-growth" />
            </h1>
            <p className="rise lede mt-6 max-w-[34rem] text-[#d5e1f2]" style={{ "--delay": "380ms" } as React.CSSProperties}>
              We build AI, software and intelligent business systems that help businesses operate smarter, move faster and unlock new opportunities.
            </p>
            <div className="rise mt-9 flex flex-wrap gap-3" style={{ "--delay": "480ms" } as React.CSSProperties}>
              <ButtonLink href="/solutions" arrow>Explore Solutions</ButtonLink>
              <ButtonLink href="/contact" variant="ghost-dark">Start a Project</ButtonLink>
            </div>
          </div>
          <div className="relative mx-auto -mt-2 w-full max-w-[27rem] sm:max-w-[34rem] lg:-mr-14 lg:mt-4 lg:w-[118%] lg:max-w-[47rem] lg:justify-self-end">
            <SiboStage />
          </div>
        </div>
        <div className="wrap relative z-10 -mt-6 pb-8 md:pb-12 lg:-mt-16">
          <ul className="grid grid-cols-2 overflow-hidden rounded-3xl border border-electric/25 bg-navy/75 backdrop-blur-md lg:grid-cols-4">
            {capabilities.map((c, i) => (
              <li key={c.name} className={`border-electric/15 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
                <Link href={c.href} className="group flex h-full flex-col gap-3 p-4 transition-colors duration-200 hover:bg-white/5 sm:flex-row sm:items-center sm:gap-4 sm:p-6 md:justify-center">
                  <c.icon aria-hidden className={`h-8 w-8 shrink-0 md:h-9 md:w-9 ${c.tint}`} strokeWidth={1.7} />
                  <span className="grid leading-tight"><span className="font-bold">{c.name}</span><span className="mt-0.5 text-sm text-haze">{c.note}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </PauseOffscreen>
    </section>
  );
}
