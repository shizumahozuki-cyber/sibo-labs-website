"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

/** Uncovers its content the first time it enters the viewport. Content is visible without script. */
export function Reveal({ children, as: Tag = "div", kind = "rise", className = "", delay = 0, style }: { children: ReactNode; as?: ElementType; kind?: "rise" | "uncover"; className?: string; delay?: number; style?: CSSProperties }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < innerHeight * 0.92) return;
    el.dataset.state = "wait";
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.dataset.state = "done";
      io.disconnect();
    }, { rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`${kind} ${className}`} style={{ transitionDelay: delay ? `${delay}s` : undefined, ...style }}>{children}</Tag>;
}
