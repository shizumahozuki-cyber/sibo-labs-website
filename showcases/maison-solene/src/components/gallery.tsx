"use client";

import { useEffect, useRef, useState } from "react";
import { Photo } from "@showcases/shared/photo";
import { photos, type PhotoName } from "@/data/photos";

const shots: { photo: PhotoName; title: string; alt: string; cls: string }[] = [
  { photo: "dusk", title: "The terrace, 18:42", alt: "Infinity pool and villa at dusk", cls: "md:col-span-8 aspect-[16/10]" },
  { photo: "spa", title: "The bathhouse", alt: "Vaulted bathhouse with a round pool", cls: "md:col-span-4 aspect-[4/5] md:aspect-auto" },
  { photo: "still", title: "Breakfast, lower garden", alt: "Oranges and juice in morning light", cls: "md:col-span-4 aspect-[4/5]" },
  { photo: "suite", title: "Pool Pavilion, doors open", alt: "Bedroom open to the sea", cls: "md:col-span-8 aspect-[3/2] md:aspect-auto" },
  { photo: "dining", title: "La Table Basse, before service", alt: "Dinner table under woven lamps", cls: "md:col-span-7 aspect-[3/2]" },
  { photo: "dawn", title: "The terrace, 6:10", alt: "Infinity pool at dawn", cls: "md:col-span-5 aspect-[3/2] md:aspect-auto" },
  { photo: "night", title: "The terrace, 22:30", alt: "Pool and villa under stars", cls: "md:col-span-5 aspect-[3/2] md:aspect-auto" },
  { photo: "villa", title: "Cliff Villa, lower floor", alt: "Villa facade glowing at dusk", cls: "md:col-span-7 aspect-[3/2]" },
];

export function Gallery({ limit }: { limit?: number }) {
  const list = limit ? shots.slice(0, limit) : shots;
  const [at, setAt] = useState<number | null>(null);
  const box = useRef<HTMLDialogElement>(null);
  const move = (d: number) => setAt((i) => (i === null ? i : (i + d + list.length) % list.length));
  useEffect(() => {
    const d = box.current;
    if (!d) return;
    if (at !== null && !d.open) d.showModal();
    if (at === null && d.open) d.close();
  }, [at]);
  return (
    <>
      <ul className="grid gap-4 md:grid-cols-12 md:gap-6">
        {list.map((s, i) => (
          <li key={s.photo} className={`${s.cls} min-w-0`}>
            <button type="button" onClick={() => setAt(i)} className="group relative block size-full overflow-hidden text-left" aria-label={`Open ${s.title}`}>
              <Photo photo={photos[s.photo]} alt={s.alt} sizes="(min-width: 768px) 60vw, 100vw" className="size-full object-cover transition-transform duration-[1800ms] ease-[var(--ease-slow)] group-hover:scale-[1.035]" />
              <span className="absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgb(13_11_9/0.75),transparent)] px-6 pt-14 pb-5 opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100">{s.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={box} onClose={() => setAt(null)} onClick={(e) => e.target === box.current && setAt(null)} onKeyDown={(e) => { if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); }} aria-label="Photograph" className="m-0 h-full max-h-none w-full max-w-none bg-night/96 text-ivory backdrop:bg-night">
        {at !== null && (
          <figure className="grid h-full grid-rows-[1fr_auto] gap-4 p-5 md:p-10">
            <div className="relative min-h-0"><Photo key={at} photo={photos[list[at].photo]} alt={list[at].alt} className="appear absolute inset-0 size-full object-contain" /></div>
            <figcaption className="flex items-center justify-between gap-4">
              <span className="i-lg">{list[at].title}</span>
              <span className="flex gap-2">
                <button type="button" className="min-h-12 px-3 text-champagne" onClick={() => move(-1)}>Previous</button>
                <button type="button" className="min-h-12 px-3 text-champagne" onClick={() => move(1)}>Next</button>
                <button type="button" className="min-h-12 px-3 text-champagne" onClick={() => setAt(null)}>Close</button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
