"use client";
import { useEffect, useRef } from "react";

/** Stops ambient loops while they are off screen, to save battery and CPU. */
export function PauseOffscreen({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("paused", !e.isIntersecting));
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}
