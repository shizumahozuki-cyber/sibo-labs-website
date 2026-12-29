"use client";

import { useEffect, useRef, useState } from "react";
import { floors } from "@/data/content";
import { Core } from "./core";

const order = [...floors].reverse();

/** The core separates into its five floors while the visitor scrolls past them. */
export function StackStory({ level = 2 }: { level?: 2 | 3 }) {
  const [on, setOn] = useState(-1);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { const i = Number((e.target as HTMLElement).dataset.i); if (e.isIntersecting) setOn(i); else if (i === 0 && e.boundingClientRect.top > 0) setOn(-1); }), { rootMargin: "-46% 0px -46% 0px" });
    items.current.forEach((x) => x && io.observe(x));
    return () => io.disconnect();
  }, []);
  const H = level === 2 ? "h2" : "h3";
  return (
    <div className="wrap grid lg:grid-cols-[1.25fr_1fr] lg:gap-10">
      <div className="sticky top-0 z-0 h-[46svh] lg:h-svh"><Core state={{ open: 0, stack: on >= 0 ? 1 : 0, floor: on >= 0 ? order[on].y : null }} distance={19.5} className="size-full [mask-image:linear-gradient(180deg,transparent,#000_12%,#000_72%,transparent)]" /></div>
      <ol className="relative z-10 pb-[12vh] lg:py-[26vh]">
        {order.map((f, i) => (
          <li key={f.id} data-i={i} ref={(x) => { items.current[i] = x; }} className="flex min-h-[62svh] flex-col justify-center">
            <div className={`glass rounded-3xl p-6 sm:p-8 lg:border-transparent lg:bg-transparent lg:p-0 lg:backdrop-blur-none ${on === i ? "" : "is-dim"}`}>
              <H className="h-sec text-cyan transition-opacity duration-500 lg:in-[.is-dim]:opacity-45">{f.name}</H><p className="mt-4 font-display text-[1.45rem] leading-snug font-semibold tracking-[-0.02em] transition-opacity duration-500 lg:in-[.is-dim]:opacity-60">{f.short}</p><p className="lead mt-4 max-w-[44ch] transition-opacity duration-500 lg:in-[.is-dim]:opacity-80">{f.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
