"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/** Fades content in once, the first time it is reached. Visible without script. */
export function Unveil({ children, as: Tag = "div", className = "", delay = 0 }: { children: ReactNode; as?: ElementType; className?: string; delay?: number }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches || el.getBoundingClientRect().top < innerHeight * 0.95) return;
    el.dataset.state = "wait";
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.dataset.state = "done"; io.disconnect(); } }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`unveil ${className}`} style={delay ? { transitionDelay: `${delay}s` } : undefined}>{children}</Tag>;
}
