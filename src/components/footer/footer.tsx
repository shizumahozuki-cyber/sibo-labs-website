import Link from "next/link";
import { footerNav, legalNav } from "@/data/navigation";
import { site } from "@/data/site";
import { emblemPaths, Logo } from "@/components/ui/logo";
import { Pending } from "@/components/ui/pending";

const icons: Record<string, string> = {
  facebook: "M14 8.5V6.8c0-.8.5-1 .9-1H17V2.2L14.1 2.200C10.900 2.200 10 4.600 10 6.300v2.200H7.500V12H10v10h4V12h2.700l.4-3.500H14Z",
  linkedin: "M6.500 8.800H3V21h3.500V8.800ZM4.700 3a2 2 0 1 0 0 4.100 2 2 0 0 0 0-4.100ZM21 14c0-3.300-1.700-5.500-4.500-5.500-1.600 0-2.700.8-3.200 1.700V8.800H9.900V21h3.500v-6.400c0-1.700.6-2.900 2.100-2.900 1.400 0 2 1.100 2 2.900V21H21v-7Z",
  youtube: "M22 7.700c-.2-1.500-.9-2.400-2.500-2.600C17.600 4.800 12 4.800 12 4.800s-5.600 0-7.500.3C2.900 5.300 2.200 6.200 2 7.700a30 30 0 0 0 0 8.600c.2 1.500.9 2.400 2.500 2.600 1.900.3 7.500.3 7.500.3s5.600 0 7.500-.3c1.600-.2 2.300-1.100 2.500-2.600a30 30 0 0 0 0-8.600ZM10 15.400V8.600l6 3.400-6 3.400Z",
  instagram: "M12 7.200a4.800 4.800 0 1 0 0 9.600 4.800 4.800 0 0 0 0-9.600Zm0 7.900a3.100 3.100 0 1 1 0-6.200 3.100 3.100 0 0 1 0 6.200ZM17 5.900a1.100 1.100 0 1 0 0 2.200 1.100 1.100 0 0 0 0-2.200ZM16.500 2h-9A5.500 5.500 0 0 0 2 7.500v9A5.500 5.500 0 0 0 7.500 22h9a5.500 5.500 0 0 0 5.500-5.500v-9A5.500 5.500 0 0 0 16.500 2Zm3.700 14.500a3.700 3.700 0 0 1-3.700 3.700h-9a3.700 3.700 0 0 1-3.700-3.700v-9a3.700 3.700 0 0 1 3.700-3.700h9a3.700 3.700 0 0 1 3.700 3.700v9Z",
};

export function Footer() {
  const social = site.social.filter((s) => s.href);
  const { email, phone, address } = site.contact;
  return (
    <footer data-theme="dark" className="relative isolate overflow-hidden bg-navy text-white">
      <svg aria-hidden viewBox="40 40 680 725" className="absolute -right-40 -bottom-72 -z-10 w-[46rem] opacity-[0.16]"><path d={emblemPaths.leaf} fill="#79e65a" /><path d={emblemPaths.wave} fill="#2878e5" /></svg>
      <div className="wrap grid gap-14 pt-20 pb-12 lg:grid-cols-[1.15fr_2fr]">
        <div className="max-w-sm">
          <Link href="/"><Logo tagline={site.tagline} /><span className="sr-only">Home page</span></Link>
          <p className="mt-6 text-haze">{site.shortDescription}</p>
          <address className="mt-6 grid gap-2 not-italic">
            {email ? <a className="w-fit font-semibold underline-offset-4 hover:underline" href={`mailto:${email}`}>{email}</a> : <span className="text-haze"><Pending>Contact email to be added</Pending></span>}
            {phone && <a className="w-fit font-semibold underline-offset-4 hover:underline" href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>}
            {address && <span className="text-haze">{address}</span>}
          </address>
          {social.length > 0 && (
            <ul className="mt-6 flex gap-2">
              {social.map((s) => (
                <li key={s.id}><a href={s.href!} aria-label={s.label} className="grid h-11 w-11 place-items-center rounded-full border border-white/20 transition-colors hover:border-white"><svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden><path d={icons[s.id]} /></svg></a></li>
              ))}
            </ul>
          )}
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {footerNav.map((g) => (
            <div key={g.title}>
              <h2 className="text-base font-bold tracking-normal">{g.title}</h2>
              <ul className="mt-3">
                {g.links.map((l) => {
                  // The showcases are separate websites, so they need a full page load.
                  const Tag = l.href.startsWith("/showcases") ? "a" : Link;
                  return <li key={l.label}><Tag href={l.href} className="flex min-h-10 items-center py-1 text-[0.9375rem] leading-snug text-haze transition-colors hover:text-white">{l.label}</Tag></li>;
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-white/12 py-7 pr-20 text-sm text-haze">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6">{legalNav.map((l) => <li key={l.href}><Link href={l.href} className="flex min-h-10 items-center hover:text-white">{l.label}</Link></li>)}</ul>
        </div>
      </div>
    </footer>
  );
}
