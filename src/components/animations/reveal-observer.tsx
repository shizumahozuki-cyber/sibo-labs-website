"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const from: Record<string, string> = { "": "translateY(26px)", scale: "scale(0.94)", left: "translateX(-32px)", right: "translateX(32px)" };

/**
 * One observer for every [data-reveal] element, so sections can stay server components.
 * It animates with the Web Animations API and never edits the markup, which keeps it safe
 * for parts of the page that React has not hydrated yet.
 */
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    (window as unknown as { __reveal?: boolean }).__reveal = true;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = new WeakSet<Element>();
    const show = (el: HTMLElement) => {
      if (el.getAnimations().some((a) => a.id === "reveal")) return;
      const transform = calm ? "none" : (from[el.dataset.reveal === "true" ? "" : (el.dataset.reveal ?? "")] ?? from[""]);
      const delay = calm ? 0 : parseFloat(el.style.getPropertyValue("--delay")) || 0;
      el.animate([{ opacity: 0, transform }, { opacity: 1, transform: "none" }], { id: "reveal", duration: calm ? 300 : 800, delay, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "both" });
    };
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting || e.boundingClientRect.top < 0) { show(e.target as HTMLElement); io.unobserve(e.target); }
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.05 });
    const scan = () => document.querySelectorAll("[data-reveal]").forEach((el) => { if (!seen.has(el)) { seen.add(el); io.observe(el); } });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [pathname]);
  return null;
}
