import Link from "next/link";
import { Mark } from "./logo";

const cols = [["Company", [["About", "/about/"], ["Contact", "/contact/"]]], ["Platform", [["Solutions", "/solutions/"], ["Technology", "/technology/"]]], ["Products", [["Relay", "/products/#relay"], ["Lens", "/products/#lens"], ["Grid", "/products/#grid"]]]] as const;

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-line">
      <div className="wrap grid gap-12 pt-20 pb-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div><Mark className="size-12" /><p className="h-card mt-6 max-w-[20ch] font-display font-semibold">Software that does the work and shows its reasons.</p></div>
        {cols.map(([t, l]) => <nav key={t} aria-label={t}><h2 className="font-sans text-base font-medium tracking-normal text-fog">{t}</h2><ul className="mt-3 grid gap-2">{l.map(([n, h]) => <li key={h}><Link href={h} className="hover:text-cyan">{n}</Link></li>)}</ul></nav>)}
      </div>
      <p aria-hidden="true" className="wrap -mb-[0.14em] bg-[linear-gradient(180deg,#2f6bff,#0a1230_88%)] bg-clip-text font-display text-[clamp(6rem,24.5vw,23rem)] leading-[0.86] font-bold tracking-[-0.06em] text-transparent select-none">Nexora</p>
      <div className="relative border-t border-line bg-void"><p className="wrap py-6 text-[0.9375rem] text-fog">Nexora is a fictional company. The demos run in your browser with sample data and do not contact an AI service.</p></div>
    </footer>
  );
}
