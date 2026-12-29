"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, ChevronDown, X } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { SiteLink } from "@/components/ui/site-link";
import { Logo } from "@/components/ui/logo";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current; if (!d) return;
    if (open && !d.open) { d.showModal(); document.documentElement.style.overflow = "hidden"; }
    if (!open && d.open) d.close();
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);

  return (
    <dialog ref={ref} onClose={onClose} aria-label="Menu" data-theme="dark" className="sheet night fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto overscroll-contain text-white backdrop:bg-navy/70">
      <div className="flex min-h-full flex-col px-5 pt-5 pb-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" onClick={onClose} aria-label="Sibo Labs, home"><Logo /></Link>
          <button type="button" onClick={onClose} aria-label="Close menu" className="grid h-12 w-12 place-items-center rounded-full border border-white/20"><X size={22} aria-hidden /></button>
        </div>
        <nav aria-label="Mobile" className="mt-6 flex-1">
          <ul>
            {mainNav.map((i) => (
              <li key={i.label} className="border-b border-white/10">
                {i.children ? (
                  <details name="mobile-nav" className="group/d">
                    <summary className="flex min-h-16 list-none items-center justify-between text-2xl font-bold tracking-tight [&::-webkit-details-marker]:hidden">
                      {i.label}<ChevronDown aria-hidden className="transition-transform duration-200 group-open/d:rotate-180" />
                    </summary>
                    <ul className="grid gap-1 pb-5">
                      <li><SiteLink href={i.href} onClick={onClose} className="flex min-h-11 items-center gap-2 font-semibold text-growth">All {i.label.toLowerCase()} <ArrowRight size={16} aria-hidden /></SiteLink></li>
                      {i.children.map((c) => <li key={c.href}><SiteLink href={c.href} onClick={onClose} className="flex min-h-11 items-center text-haze">{c.label}</SiteLink></li>)}
                    </ul>
                  </details>
                ) : <Link href={i.href} onClick={onClose} className="flex min-h-16 items-center text-2xl font-bold tracking-tight">{i.label}</Link>}
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-8 grid gap-3">
          <Link href="/contact" onClick={onClose} className="btn btn-primary w-full">Let&apos;s Talk <ArrowRight size={18} aria-hidden /></Link>
          <div className="grid grid-cols-2 gap-3">
            <Link href="/login?type=client" onClick={onClose} className="btn btn-ghost-dark btn-sm">Client login</Link>
            <Link href="/login?type=partner" onClick={onClose} className="btn btn-ghost-dark btn-sm">Partner login</Link>
          </div>
        </div>
      </div>
    </dialog>
  );
}
