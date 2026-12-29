"use client";

import Link from "next/link";
import { useState } from "react";
import { Photo } from "@showcases/shared/photo";
import { photos } from "@/data/photos";
import { services } from "@/data/services";

/** Four services. Pointing at one brings its building forward. */
export function ServiceList() {
  const [on, setOn] = useState(0);
  return (
    <div className="grid12 mt-12 items-start gap-y-10 md:mt-16">
      <ul className="col-span-12 lg:col-span-7">
        {services.map((s, i) => (
          <li key={s.id} className="border-t border-travertine last:border-b">
            <Link href={`/services/#${s.id}`} onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)} className={`grid gap-x-8 gap-y-2 py-8 md:grid-cols-[1fr_1fr] md:py-10 lg:pr-10`}>
              <h3 className={`t-lg transition-opacity duration-700 ${on === i ? "" : "lg:opacity-60"}`}>{s.name}</h3>
              <p className="max-w-[40ch] text-stone">{s.line}</p>
            </Link>
          </li>
        ))}
      </ul>
      <div className="relative col-span-5 hidden aspect-[4/5] overflow-hidden bg-bone lg:block" aria-hidden="true">
        {services.map((s, i) => (
          <Photo key={s.id} photo={photos[s.photo]} alt="" sizes="36vw" className="absolute inset-0 size-full object-cover transition-[clip-path] duration-[1200ms] ease-[var(--ease-slow)]" style={{ clipPath: i <= on ? "inset(0)" : "inset(100% 0 0 0)", zIndex: i }} />
        ))}
      </div>
    </div>
  );
}
