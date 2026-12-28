import Image from "next/image";
import { FolderKanban, Handshake } from "lucide-react";
import { portals } from "@/data/portals";
import { pageMeta } from "@/lib/metadata";
import { ButtonLink } from "@/components/ui/button";

export const metadata = pageMeta("Login", "Client and partner accounts for Sibo Labs.", "/login", { robots: { index: false, follow: true } });

const entries = [
  { id: "client", icon: FolderKanban, name: "Client account", text: "For following your project, files, invoices and support requests.", modules: portals.client.modules.slice(1, 6), cta: { label: "Contact your project team", href: "/contact?service=support" } },
  { id: "partner", icon: Handshake, name: "Partner account", text: "For registering deals and following leads, customers and commission.", modules: portals.partner.modules.slice(1, 6), cta: { label: "Apply to the network", href: "/partners#apply" } },
];

export default function Login() {
  return (
    <section data-theme="dark" className="night min-h-dvh pt-32 pb-24 text-white md:pt-40">
      <div className="wrap">
        <div className="flex items-end justify-between gap-8">
          <div><h1 className="display-2 font-extrabold">Accounts are not open yet.</h1><p className="lede mt-5 max-w-[54ch] text-[#d5e1f2]">We are preparing private portals for clients and partners. Sign-in will appear here when they are ready.</p></div>
          <Image src="/mascot/think.webp" alt="" width={900} height={900} sizes="240px" className="hidden w-60 shrink-0 lg:block" />
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {entries.map((e) => (
            <div key={e.id} id={e.id} className="flex flex-col rounded-[2rem] border border-white/14 bg-navy/60 p-6 md:p-10">
              <e.icon className="h-10 w-10 text-growth" strokeWidth={1.6} aria-hidden /><h2 className="mt-6 text-[1.75rem] font-extrabold">{e.name}</h2><p className="mt-2 text-haze">{e.text}</p>
              <h3 className="mt-7 text-base font-bold tracking-normal">Planned features</h3><ul className="mt-2 mb-9 grid gap-1.5 text-haze">{e.modules.map((m) => <li key={m}>{m}</li>)}</ul>
              <ButtonLink href={e.cta.href} variant="ghost-dark" className="mt-auto self-start">{e.cta.label}</ButtonLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
