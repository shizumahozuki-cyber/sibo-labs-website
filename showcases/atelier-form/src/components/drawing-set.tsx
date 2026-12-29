"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { Photo } from "@showcases/shared/photo";
import { photos } from "@/data/photos";
import type { Drawing } from "@/data/projects";

/** The drawings of one building, one sheet at a time, with real dimensions. */
export function DrawingSet({ drawings, className = "" }: { drawings: Drawing[]; className?: string }) {
  const [i, setI] = useState(0);
  const id = useId();
  const d = drawings[i];
  const photo = photos[d.photo];
  const keys = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const n = (i + step + drawings.length) % drawings.length;
    setI(n);
    document.getElementById(`${id}-t${n}`)?.focus();
  };
  return (
    <div className={className}>
      <div role="tablist" aria-label="Drawings" onKeyDown={keys} className="flex flex-wrap gap-x-8 gap-y-1">
        {drawings.map((t, n) => (
          <button key={t.id} id={`${id}-t${n}`} role="tab" type="button" aria-selected={n === i} aria-controls={`${id}-p`} tabIndex={n === i ? 0 : -1} onClick={() => setI(n)}
            className="min-h-11 border-b border-transparent text-stone transition-colors hover:text-ink aria-selected:border-ink aria-selected:text-ink">
            {t.label}
          </button>
        ))}
      </div>
      <div id={`${id}-p`} role="tabpanel" aria-labelledby={`${id}-t${i}`} className="mt-8 md:mt-12">
        <figure key={d.id} className="settle">
          <div className="flex min-h-[240px] items-end justify-center md:min-h-[440px]">
            <div className="relative w-full" style={{ maxWidth: photo.h > photo.w ? `min(100%, ${Math.round((620 * photo.w) / photo.h)}px)` : undefined }}>
              <Photo photo={photo} alt={`${d.label} drawing. ${d.note}`} sizes="(min-width: 1000px) 900px, 100vw" className="h-auto w-full" />
              {d.rooms?.map((r) => (
                <span key={r.name} className="absolute -translate-x-1/2 -translate-y-1/2 bg-bone/85 px-1.5 text-[clamp(0.7rem,1.05vw,0.9375rem)] leading-snug text-ink" style={{ left: `${r.x}%`, top: `${r.y}%` }}>{r.name}</span>
              ))}
            </div>
          </div>
          {d.dimension && (
            <div className="mx-auto mt-5" style={{ maxWidth: photo.h > photo.w ? `min(100%, ${Math.round((620 * photo.w) / photo.h)}px)` : undefined }} aria-hidden="true">
              <div className="flex items-center gap-3 text-[0.9375rem] whitespace-nowrap tabular-nums" style={{ marginLeft: `${d.span?.[0] ?? 0}%`, marginRight: `${100 - (d.span?.[1] ?? 100)}%` }}>
                <span className="relative h-px flex-1 bg-ink before:absolute before:-top-1 before:left-0 before:h-[9px] before:w-px before:rotate-45 before:bg-ink" />
                {d.dimension}
                <span className="relative h-px flex-1 bg-ink after:absolute after:-top-1 after:right-0 after:h-[9px] after:w-px after:rotate-45 after:bg-ink" />
              </div>
            </div>
          )}
          <figcaption className="t-note mt-6 max-w-[56ch]">{d.note}</figcaption>
        </figure>
      </div>
    </div>
  );
}
