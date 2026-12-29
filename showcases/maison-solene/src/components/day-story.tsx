"use client";

import { useEffect, useRef, useState } from "react";
import { Photo } from "@showcases/shared/photo";
import { photos } from "@/data/photos";
import { day } from "@/data/resort";

/** A day at the resort. The picture holds still while the hours pass beside it. */
export function DayStory() {
  const [on, setOn] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setOn(Number((e.target as HTMLElement).dataset.i))), { rootMargin: "-48% 0px -48% 0px" });
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div className="grid gap-x-16 lg:grid-cols-[1.12fr_1fr] xl:gap-x-28">
      <div className="hidden lg:block">
        <div className="sticky top-0 h-svh py-10">
          <div className="relative h-full overflow-hidden rounded-t-full">
            {day.map((m, i) => (
              <Photo key={m.time} photo={photos[m.photo]} alt={i === on ? m.alt : ""} sizes="52vw" className="absolute inset-0 size-full object-cover transition-[opacity,transform] duration-[1600ms] ease-[var(--ease-slow)]" style={{ opacity: i === on ? 1 : 0, transform: i === on ? "scale(1)" : "scale(1.06)" }} />
            ))}
          </div>
        </div>
      </div>
      <ol className="lg:py-[24vh]">
        {day.map((m, i) => (
          <li key={m.time} data-i={i} ref={(el) => { items.current[i] = el; }} className={`flex flex-col justify-center border-t border-gold/25 py-12 lg:min-h-[56vh] lg:border-0 ${i === on ? "" : "is-dim"}`}>
            <Photo photo={photos[m.photo]} alt={m.alt} sizes="100vw" className="mb-8 aspect-[4/3] w-full rounded-t-full object-cover lg:hidden" />
            <time className="text-[1.35rem] text-gold tabular-nums transition-opacity duration-700 lg:in-[.is-dim]:opacity-75">{m.time}</time>
            <h3 className="d-xl mt-3 transition-opacity duration-700 lg:in-[.is-dim]:opacity-45">{m.name}</h3>
            <p className="mt-5 max-w-[42ch] text-shade transition-opacity duration-700 lg:in-[.is-dim]:opacity-80">{m.text}</p>
            <p className="mt-4 text-champagne">{m.length}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
