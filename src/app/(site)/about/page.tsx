import Image from "next/image";
import { about } from "@/data/company";
import { pageMeta } from "@/lib/metadata";
import { PageHero } from "@/components/hero/page-hero";
import { FinalCta } from "@/components/sections/final-cta";
import { AboutArt } from "@/components/sections/about-art";
import { Pending } from "@/components/ui/pending";

export const metadata = pageMeta("About", "Sibo Labs builds practical software, AI and automation, and is working toward its own software products.", "/about");

export default function About() {
  return (
    <>
      <PageHero title="Building technology for what's next." text="We make intelligent technology practical for businesses, and we are working toward products of our own."
        visual={<Image src="/mascot/wave.webp" alt="Sibo, a friendly white robot with a green sprout on its head, waving" width={900} height={900} sizes="(width < 64rem) 22rem, 34rem" preload fetchPriority="high" className="w-full" />} />
      <section data-theme="light" className="section-y">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-24">
          <h2 data-reveal className="display-2">Our story</h2>
          <div className="grid max-w-[62ch] gap-6">{about.story.map((p, i) => <p key={p} data-reveal className={i ? "lede text-body" : "text-[1.5rem] leading-snug font-semibold tracking-[-0.015em] md:text-[1.75rem]"}>{p}</p>)}</div>
        </div>
      </section>
      <section data-theme="light" className="section-y relative isolate overflow-hidden bg-mist">
        <AboutArt />
        <div className="wrap grid gap-5 lg:grid-cols-2">
          <div data-reveal data-theme="dark" className="night rounded-[2rem] p-8 text-white md:p-12"><h2 className="text-xl font-bold text-growth">Mission</h2><p className="mt-4 text-[1.5rem] leading-snug font-semibold tracking-[-0.02em] md:text-[1.875rem]">{about.mission}</p></div>
          <div data-reveal style={{ "--delay": "80ms" } as React.CSSProperties} className="rounded-[2rem] bg-white p-8 shadow-[var(--shadow-card)] md:p-12"><h2 className="text-xl font-bold text-link">Vision</h2><p className="mt-4 text-[1.5rem] leading-snug font-semibold tracking-[-0.02em] md:text-[1.875rem]">{about.vision}</p></div>
        </div>
        <div className="wrap mt-24 md:mt-32"><h2 data-reveal className="display-2">What we hold ourselves to</h2>
          <dl className="mt-10 max-w-[60rem] divide-y divide-ink/12 rounded-[2rem] bg-white px-7 shadow-[var(--shadow-card)] md:px-11">{about.values.map((v) => <div key={v.name} className="grid gap-2 py-7 md:grid-cols-[16rem_1fr]"><dt className="text-[1.625rem] font-extrabold tracking-[-0.02em]">{v.name}</dt><dd className="lede text-body">{v.text}</dd></div>)}</dl></div>
      </section>
      <section data-theme="light" className="section-y">
        <div className="wrap"><h2 data-reveal className="display-2 max-w-[16ch]">Where the company is heading</h2><p data-reveal className="lede mt-5 max-w-[56ch] text-body">Sibo Labs is not meant to stay a traditional agency. Each layer supports the next.</p>
          <ol className="mt-14 grid gap-4 lg:grid-cols-3 lg:items-end">{about.direction.map((d, i) => <li key={d.name} data-reveal style={{ "--delay": `${i * 90}ms` } as React.CSSProperties} className={["bg-[#e1edff] lg:min-h-64", "bg-[#bcd9ff] lg:min-h-80", "bg-growth lg:min-h-96"][i] + " flex flex-col justify-end rounded-[2rem] p-8 text-navy"}><h3 className="text-[1.625rem] font-extrabold">{d.name}</h3><p className="mt-2 text-[#23344f]">{d.text}</p></li>)}</ol></div>
      </section>
      <section data-theme="light" className="pb-28">
        <div className="wrap"><div className="grid gap-10 rounded-[2rem] bg-mist p-8 md:p-12 lg:grid-cols-[1fr_1.5fr]">
          <h2 className="display-3 font-extrabold">The people behind Sibo Labs</h2>
          {about.founders.length ? <ul className="grid gap-8">{about.founders.map((f) => <li key={f.name} className="flex gap-6">{f.photo && <Image src={f.photo} alt={`Portrait of ${f.name}`} width={240} height={240} className="h-28 w-28 rounded-2xl object-cover" />}<div><h3 className="text-xl font-bold">{f.name}</h3><p className="font-semibold text-link">{f.role}</p><p className="mt-2 text-body">{f.bio}</p></div></li>)}</ul>
            : <div className="grid content-center gap-4"><p><Pending>Founder and team introductions to be added</Pending></p><p className="max-w-[56ch] text-body">This space is reserved for names, roles and photos supplied by Sibo Labs.</p></div>}
        </div></div>
      </section>
      <FinalCta />
    </>
  );
}
