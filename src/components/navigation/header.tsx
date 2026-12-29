"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { mainNav, type NavItem } from "@/data/navigation";
import { SiteLink } from "@/components/ui/site-link";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./mobile-menu";

type Surface = { theme: "dark" | "light"; scrolled: boolean; section: string };

/** Reads which section sits under the header, so its surface and active link can follow. */
function useSurface(pathname: string): Surface {
  const [s, set] = useState<Surface>({ theme: "dark", scrolled: false, section: "top" });
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      let theme: Surface["theme"] = "light", section = "";
      const line = 44, mid = window.innerHeight * 0.4;
      document.querySelectorAll<HTMLElement>("[data-theme]").forEach((el) => {
        // Half-width dark cards and the chat window do not count, only full surfaces.
        const r = el.getBoundingClientRect();
        if (r.width < window.innerWidth * 0.8 || el.closest(".assistant-root")) return;
        if (r.top <= line && r.bottom > line) theme = el.dataset.theme as Surface["theme"];
      });
      document.querySelectorAll<HTMLElement>("[data-section]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) section = el.dataset.section!;
      });
      const scrolled = window.scrollY > 24;
      set((p) => (p.theme === theme && p.scrolled === scrolled && p.section === section ? p : { theme, scrolled, section }));
    };
    const queue = () => { raf ||= requestAnimationFrame(read); };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); };
  }, [pathname]);
  return s;
}

function Dropdown({ item, open, setOpen, active, dark }: { item: NavItem; open: boolean; setOpen: (v: string | null) => void; active: boolean; dark: boolean }) {
  const btn = useRef<HTMLButtonElement>(null);
  const id = `menu-${item.label.toLowerCase()}`;
  const wide = item.children!.some((c) => c.object);
  return (
    <li
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(item.label)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}
      onKeyDown={(e) => { if (e.key === "Escape" && open) { setOpen(null); btn.current?.focus(); } }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null); }}
    >
      <div className="flex items-center">
        <NavLink item={item} active={active} className="pr-0.5 xl:pr-1" />
        <button ref={btn} type="button" aria-expanded={open} aria-controls={id} aria-label={`${item.label} menu`} onClick={() => setOpen(open ? null : item.label)} className="grid h-11 w-6 place-items-center">
          <ChevronDown size={15} aria-hidden className={cn("transition-transform duration-200 ease-out", open && "rotate-180")} />
        </button>
      </div>
      <div id={id} data-open={open} className={cn("menu-panel absolute top-full left-1/2 -translate-x-1/2 pt-3", wide ? "w-[40rem]" : "w-80")}>
        <ul className={cn("grid gap-1 rounded-3xl border p-3 shadow-2xl", wide && "grid-cols-2", dark ? "border-white/10 bg-navy-2 text-white shadow-black/40" : "border-ink/10 bg-white text-ink shadow-ink/15")}>
          {item.children!.map((c) => (
            <li key={c.href}>
              <SiteLink href={c.href} onClick={() => setOpen(null)} className={cn("flex h-full items-start gap-3 rounded-2xl p-3 transition-colors duration-150", dark ? "hover:bg-white/7" : "hover:bg-mist")}>
                {c.object && <Image src={`/objects/${c.object}.webp`} alt="" width={96} height={96} sizes="48px" className="-my-1 h-12 w-12 shrink-0 object-contain" />}
                <span className="grid gap-1">
                  <span className="text-[0.9375rem] leading-tight font-bold">{c.label}</span>
                  {c.note && <span className={cn("text-[0.8125rem] leading-snug", dark ? "text-haze" : "text-body")}>{c.note}</span>}
                </span>
              </SiteLink>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function NavLink({ item, active, className }: { item: NavItem; active: boolean; className?: string }) {
  return (
    <SiteLink href={item.href} aria-current={active ? "page" : undefined} className={cn("relative flex h-11 items-center px-1.5 text-sm font-semibold whitespace-nowrap xl:px-3 xl:text-[0.9375rem]", className)}>
      {item.label}
      <span aria-hidden className={cn("absolute inset-x-1.5 bottom-1.5 xl:inset-x-3 h-0.5 origin-left rounded-full bg-growth transition-transform duration-300 ease-out", active ? "scale-x-100" : "scale-x-0")} />
    </SiteLink>
  );
}

export function Header() {
  const pathname = usePathname();
  const { theme, scrolled, section } = useSurface(pathname);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const closeMobile = useCallback(() => setMobile(false), []);
  const dark = theme === "dark";
  const isActive = (i: NavItem) => {
    if (pathname === "/") return section ? i.section === section : i.href === "/";
    return i.href !== "/" && pathname.startsWith(i.href);
  };

  return (
    <header className={cn("site-header fixed inset-x-0 top-0 z-50 transition-[padding,color] duration-300 ease-out", scrolled ? "pt-3" : "pt-5", dark ? "text-white" : "text-ink")} data-theme-surface={theme}>
      <a href="#main" className="sr-only z-10 rounded-full bg-growth px-5 py-3 font-bold text-navy focus:not-sr-only focus:absolute focus:top-3 focus:left-3">Skip to content</a>
      <div className="mx-auto w-full max-w-[84rem] px-3 md:px-6">
        <div className={cn(
          "flex h-16 items-center justify-between gap-4 rounded-full border px-4 transition-[background-color,border-color,box-shadow] duration-300 md:px-6",
          !scrolled ? "border-transparent" : dark ? "border-white/10 bg-navy/85 shadow-lg shadow-black/25 backdrop-blur-lg" : "border-ink/8 bg-white/90 shadow-lg shadow-ink/8 backdrop-blur-lg",
        )}>
          <Link href="/" aria-label="Sibo Labs, home" className="flex h-11 items-center"><Logo /></Link>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center">
              {mainNav.map((i) => i.children
                ? <Dropdown key={i.label} item={i} open={open === i.label} setOpen={setOpen} active={isActive(i)} dark={dark} />
                : <li key={i.label} className={cn(i.href === "/" && "hidden xl:block")}><NavLink item={i} active={isActive(i)} /></li>)}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/login" className="hidden h-11 items-center px-3 text-[0.9375rem] font-semibold whitespace-nowrap underline-offset-4 hover:underline lg:flex"><span className="hidden xl:inline">Client / Partner&nbsp;</span>Login</Link>
            <Link href="/contact" className="btn btn-primary btn-sm hidden sm:inline-flex">Let&apos;s Talk <ArrowRight className="arrow" size={17} aria-hidden /></Link>
            <button type="button" onClick={() => setMobile(true)} aria-label="Open menu" aria-haspopup="dialog" className="grid h-11 w-11 place-items-center lg:hidden">
              <span aria-hidden className="grid w-6 gap-[7px]">
                <span className={cn("h-0.5 rounded bg-current transition-transform duration-300 ease-out", mobile && "translate-y-[4.5px] rotate-45")} />
                <span className={cn("h-0.5 rounded bg-current transition-transform duration-300 ease-out", mobile && "-translate-y-[4.5px] -rotate-45")} />
              </span>
            </button>
          </div>
        </div>
      </div>
      <MobileMenu open={mobile} onClose={closeMobile} />
    </header>
  );
}
