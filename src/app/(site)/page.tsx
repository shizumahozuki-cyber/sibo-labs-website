import type { Metadata } from "next";
import Image from "next/image";
import { about, partners } from "@/data/company";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/metadata";
import { HomeHero } from "@/components/hero/home-hero";
import { Pillars } from "@/components/sections/pillars";
import { ServiceCard } from "@/components/cards/service-card";
import { Process } from "@/components/sections/process";
import { ProductShowcase } from "@/components/sections/product-showcase";
import { IndustryRail } from "@/components/sections/industry-rail";
import { PartnerNetwork } from "@/components/sections/partner-network";
import { ShowcaseGrid } from "@/components/sections/showcase-grid";
import { FinalCta } from "@/components/sections/final-cta";
import { AboutArt } from "@/components/sections/about-art";
import { PauseOffscreen } from "@/components/animations/pause-offscreen";
import { ButtonLink, TextLink } from "@/components/ui/button";

export const metadata: Metadata = pageMeta("AI, Software and Automation for Business", site.description, "/", { title: { absolute: `${site.name} | AI, Software and Automation for Business` } });

const wide = new Set(["websites", "operations"]);

export default function Home() {
  return (
    <>
      <HomeHero />

      <section data-theme="light" className="section-y">
        <div className="wrap">
          <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.35fr_1fr]">
            <h2 data-reveal className="display-2">Technology should move your business forward.</h2>
            <p data-reveal className="lede text-body">Every business has the potential to do more. We bring together software, AI and automation to turn complicated processes into smarter ways of working.</p>
          </div>
          <div className="mt-14 md:mt-18"><Pillars /></div>
        </div>
      </section>

      <section id="solutions" data-section="solutions" data-theme="light" className="section-y bg-mist">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 data-reveal className="display-2 max-w-[15ch]">Everything your business needs to evolve.</h2>
            <TextLink href="/solutions" className="text-link">Explore all solutions</TextLink>
          </div>
          <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => <ServiceCard key={s.slug} service={s} wide={wide.has(s.slug)} delay={(i % 3) * 80} />)}
          </ul>
        </div>
      </section>

      <section id="showcases" data-section="showcases" data-theme="light" className="section-y pb-0"><ShowcaseGrid /></section>

      <section data-theme="light" className="section-y"><Process /></section>

      <section id="products" data-section="products" className="px-3 md:px-5">
        <div data-theme="dark" className="slab night text-white">
          <div className="wrap py-20 md:py-28">
            <div className="grid items-end gap-6 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
              <h2 data-reveal className="display-2">Technology we&apos;re building.</h2>
              <p data-reveal className="lede text-haze">Client work shows us which problems keep coming back. In response, we are building one product and testing two more ideas.</p>
            </div>
            <ProductShowcase />
          </div>
        </div>
      </section>

      <section id="industries" data-section="industries" data-theme="light" className="pt-24 pb-14 md:pt-36 md:pb-24"><IndustryRail /></section>

      <section id="partners" data-section="partners" className="px-3 md:px-5">
        <div data-theme="dark" className="slab bg-[radial-gradient(70%_90%_at_74%_46%,#0f3c74_0%,transparent_70%),linear-gradient(200deg,#0a2340,#081321_60%)] text-white">
          <PauseOffscreen className="wrap grid items-center gap-16 py-20 md:py-28 lg:grid-cols-[1fr_1.15fr]">
            <div>
              <h2 data-reveal className="display-2">Grow with Sibo Labs.</h2>
              <p data-reveal className="lede mt-6 text-[#d5e1f2]">Build opportunities, connect businesses with technology and grow alongside a network of ambitious partners.</p>
              <dl data-reveal className="mt-9 grid gap-5 sm:grid-cols-2">
                {partners.benefits.map((b) => <div key={b.name}><dt className="font-bold">{b.name}</dt><dd className="mt-1 text-[0.9375rem] text-haze">{b.text}</dd></div>)}
              </dl>
              <div data-reveal className="mt-10 flex flex-wrap gap-3">
                <ButtonLink href="/partners#apply" arrow>Become a Partner</ButtonLink>
                <ButtonLink href="/partners" variant="ghost-dark">Explore the Partner Program</ButtonLink>
              </div>
            </div>
            <PartnerNetwork><Image src="/mascot/thumb.webp" alt="" width={900} height={900} sizes="300px" className="float w-full" /></PartnerNetwork>
          </PauseOffscreen>
        </div>
      </section>

      <section id="about" data-section="about" data-theme="light" className="section-y relative isolate overflow-hidden">
        <AboutArt />
        <div className="wrap grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
          <div>
            <h2 data-reveal className="display-2 max-w-[12ch]">Building technology for what&apos;s next.</h2>
            <p data-reveal className="lede mt-7 max-w-[52ch] text-body">{about.story[0]}</p>
            <p data-reveal className="mt-4 max-w-[56ch] text-body">{about.story[1]}</p>
            <div data-reveal className="mt-9"><ButtonLink href="/about" variant="navy" arrow>Learn more about us</ButtonLink></div>
          </div>
          <dl data-reveal className="divide-y divide-ink/12 self-center rounded-card bg-white/90 px-7 shadow-[var(--shadow-card)] md:px-9">
            <div className="py-8"><dt className="text-xl font-extrabold">Our mission</dt><dd className="mt-2 text-body">{about.mission}</dd></div>
            <div className="py-8"><dt className="text-xl font-extrabold">Our vision</dt><dd className="mt-2 text-body">{about.vision}</dd></div>
            <div className="py-8"><dt className="text-xl font-extrabold">Our values</dt><dd className="mt-2 text-body">{about.values.map((v) => v.name).join(". ")}.</dd></div>
          </dl>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
