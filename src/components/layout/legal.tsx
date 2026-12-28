import { Pending } from "@/components/ui/pending";

export function Legal({ title, intro, sections }: { title: string; intro: string; sections: { h: string; p: string[] }[] }) {
  return (
    <>
      <section data-theme="dark" className="night rounded-b-[2rem] pt-36 pb-16 text-white md:rounded-b-[3rem] md:pt-44"><div className="wrap"><h1 className="display-2 font-extrabold">{title}</h1><p className="lede mt-5 max-w-[60ch] text-[#d5e1f2]">{intro}</p></div></section>
      <section data-theme="light" className="wrap grid gap-12 py-20 lg:grid-cols-[16rem_1fr] lg:gap-20">
        <nav aria-label="On this page" className="hidden lg:block"><ul className="sticky top-32 grid gap-1">{sections.map((s, i) => <li key={s.h}><a href={`#s${i}`} className="flex min-h-10 items-center text-[0.9375rem] font-semibold text-body hover:text-ink">{s.h}</a></li>)}</ul></nav>
        <div className="max-w-[68ch]">
          <p className="mb-12 rounded-2xl bg-mist p-6"><Pending>Draft for legal review</Pending><span className="mt-3 block text-body">This text describes how the website works today. Sibo Labs should have it reviewed and add its registered company details and effective date before launch.</span></p>
          {sections.map((s, i) => <div key={s.h} id={`s${i}`} className="mb-11"><h2 className="text-[1.5rem] font-extrabold">{s.h}</h2>{s.p.map((t) => <p key={t} className="mt-3 text-body">{t}</p>)}</div>)}
        </div>
      </section>
    </>
  );
}
