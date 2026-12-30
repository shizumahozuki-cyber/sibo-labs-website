import Image from "next/image";
import { BookOpen, Check, Handshake, Lightbulb, Network, UserRound } from "lucide-react";
import { partners } from "@/data/company";
import { pageMeta } from "@/lib/metadata";
import { PageHero } from "@/components/hero/page-hero";
import { PartnerNetwork } from "@/components/sections/partner-network";
import { getSiteDetails } from "@/lib/site/details";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { Tilt } from "@/components/animations/tilt";
import { PauseOffscreen } from "@/components/animations/pause-offscreen";
import { ButtonLink } from "@/components/ui/button";
import { Pending } from "@/components/ui/pending";

export const metadata = pageMeta("Partner Network", "Introduce businesses to technology they need and work with Sibo Labs on real customer projects.", "/partners");
const icons = { referral: UserRound, sales: Handshake, solution: Network, industry: Lightbulb } as Record<string, typeof Network>;

export default async function Partners() {
  const { email } = await getSiteDetails();
  return (
    <>
      <PageHero title="Grow with Sibo Labs." text="Build opportunities, connect businesses with technology and grow alongside a network of ambitious partners."
        actions={<><ButtonLink href="#apply" arrow>Become a Partner</ButtonLink><ButtonLink href="#roles" variant="ghost-dark">See partner roles</ButtonLink></>}
        visual={<Image src="/mascot/thumb.webp" alt="Sibo, the Sibo Labs robot mascot, giving a thumbs up" width={900} height={900} sizes="(width < 64rem) 22rem, 34rem" preload fetchPriority="high" className="w-full" />} />

      <section data-theme="light" className="section-y">
        <div className="wrap grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-24">
          <div><h2 data-reveal className="display-2">What the program is</h2><p data-reveal className="mt-7 text-[1.375rem] leading-relaxed font-medium text-ink">{partners.what}</p></div>
          <div data-reveal><h3 className="text-xl font-extrabold">A good fit if you are one of these</h3><ul className="mt-5 grid gap-4">{partners.who.map((w) => <li key={w} className="flex gap-3 text-body"><Check className="mt-0.5 shrink-0 text-leaf" size={21} aria-hidden />{w}</li>)}</ul></div>
        </div>
      </section>

      <section id="roles" data-theme="light" className="section-y bg-mist">
        <div className="wrap">
          <h2 data-reveal className="display-2 max-w-[14ch]">Four ways to work with us</h2>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2">
            {partners.roles.map((r, k) => { const I = icons[r.id]; return (
              <li key={r.id} data-reveal style={{ "--delay": `${(k % 2) * 80}ms` } as React.CSSProperties}><Tilt max={3} className="flex h-full gap-6 rounded-card bg-white p-7 shadow-[var(--shadow-card)] md:p-9"><I className="mt-1 h-9 w-9 shrink-0 text-blue" strokeWidth={1.7} aria-hidden /><div><h3 className="text-[1.5rem] font-extrabold">{r.name}</h3><p className="mt-2 text-body">{r.text}</p><p className="mt-4 font-bold text-leaf">{r.does}</p></div></Tilt></li>); })}
          </ul>
        </div>
      </section>

      <section className="bg-mist px-3 md:px-5">
        <div data-theme="dark" className="slab bg-[radial-gradient(60%_80%_at_24%_46%,#0f3c74_0%,transparent_70%),linear-gradient(#081321,#081321)] text-white">
          <PauseOffscreen className="wrap grid items-center gap-16 py-20 md:py-28 lg:grid-cols-[1.1fr_1fr]">
            <PartnerNetwork><Image src="/mascot/wave.webp" alt="" width={900} height={900} sizes="300px" className="w-full" /></PartnerNetwork>
            <div><h2 data-reveal className="display-2">What partners get</h2><dl className="mt-10 grid gap-7">{partners.benefits.map((b) => <div key={b.name}><dt className="text-xl font-bold">{b.name}</dt><dd className="mt-1 text-haze">{b.text}</dd></div>)}</dl></div>
          </PauseOffscreen>
        </div>
      </section>

      <section id="commission" data-theme="light" className="section-y bg-mist">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div><h2 data-reveal className="display-2">How commission works</h2>
            <ul className="mt-8 divide-y divide-ink/12 border-y border-ink/12">{partners.commission.principles.map((p) => <li key={p} className="py-5 text-lg font-semibold">{p}</li>)}</ul>
            <p className="mt-6 text-body">{partners.commission.policy ?? <Pending>Commission rates and terms to be published by Sibo Labs</Pending>}</p></div>
          <div data-reveal className="self-start rounded-[2rem] bg-white p-8 shadow-[var(--shadow-card)] md:p-11"><BookOpen className="h-10 w-10 text-blue" strokeWidth={1.7} aria-hidden /><h3 className="display-3 mt-5 font-extrabold">Training and resources</h3><p className="mt-3 text-body">We are preparing a Partner Academy with product knowledge, sales guidance and materials you can share with customers. Until it opens, onboarding is done directly with our team.</p></div>
        </div>
      </section>

      <section id="apply" data-theme="light" className="section-y">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <div><h2 data-reveal className="display-2">Apply to join</h2><p className="lede mt-5 text-body">Tell us about yourself. There is no fee.</p>
            <ol className="mt-9 grid gap-6">{partners.steps.map((s, k) => <li key={s} className="flex gap-4"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy text-sm font-extrabold text-growth">{k + 1}</span><span className="pt-1 font-semibold">{s}</span></li>)}</ol></div>
          <div className="-mx-2 rounded-[2rem] bg-mist p-2 md:p-4"><InquiryForm kind="partner" contactEmail={email} /></div>
        </div>
      </section>
    </>
  );
}
