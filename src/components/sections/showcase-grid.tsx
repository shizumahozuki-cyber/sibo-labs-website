import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { showcases } from "@/data/showcases";

/** Plain links on purpose: the showcases are separate websites, so the browser has to load them in full. */
export function ShowcaseGrid() {
  return (
    <div className="wrap">
      <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.35fr_1fr]">
        <h2 data-reveal className="display-2">Six directions for a website.</h2>
        <p data-reveal className="lede text-body">Complete demonstration sites you can open and try. We made them to show how differently a website can look and work. The brands are fictional.</p>
      </div>
      <ul className="mt-14 grid gap-x-6 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
        {showcases.map((s, i) => (
          <li key={s.slug} data-reveal style={{ "--delay": `${(i % 3) * 80}ms` } as React.CSSProperties}>
            <a href={`/showcases/${s.slug}/`} className="group block">
              <span className="block overflow-hidden rounded-2xl bg-mist shadow-[var(--shadow-card)] transition-shadow duration-300 group-hover:shadow-[var(--shadow-lift)]">
                <Image src={`/images/showcases/${s.slug}.webp`} alt="" width={1440} height={900} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
              </span>
              <span className="mt-5 flex items-baseline justify-between gap-4"><span className="text-[1.375rem] font-extrabold tracking-[-0.02em]">{s.name}</span><span className="text-[0.9375rem] font-semibold text-link">{s.style}</span></span>
              <span className="mt-1 block text-body">{s.line}</span>
            </a>
          </li>
        ))}
      </ul>
      <a href="/showcases/" className="btn btn-navy mt-14">Explore the showcases<ArrowRight className="arrow" size={18} aria-hidden /></a>
    </div>
  );
}
