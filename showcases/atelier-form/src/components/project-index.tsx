"use client";

import Link from "next/link";
import { useState } from "react";
import { Photo } from "@showcases/shared/photo";
import { photos } from "@/data/photos";
import { projects, type Project } from "@/data/projects";
import { ProjectCard } from "./project-card";

const types = ["All", "House", "Interior", "Public"] as const;
const span = ["md:col-span-7", "md:col-span-5 md:mt-40", "md:col-span-8 md:col-start-3 md:mt-28", "md:col-span-4 md:mt-28", "md:col-span-7 md:col-start-6 md:mt-56"];

export function ProjectIndex() {
  const [type, setType] = useState<(typeof types)[number]>("All");
  const [view, setView] = useState<"plates" | "list">("plates");
  const [on, setOn] = useState<Project>(projects[0]);
  const shown = projects.filter((p) => type === "All" || p.type === type);
  const chip = "min-h-11 text-stone border-b border-transparent hover:text-ink aria-pressed:text-ink aria-pressed:border-ink transition-colors";
  return (
    <>
      <div className="wrap mt-14 flex flex-wrap items-center justify-between gap-x-10 gap-y-3 md:mt-20">
        <div role="group" aria-label="Filter by type" className="flex flex-wrap gap-x-7">
          {types.map((t) => <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)} className={chip}>{t === "All" ? "All work" : t === "House" ? "Houses" : t === "Interior" ? "Interiors" : "Public"}</button>)}
        </div>
        <div role="group" aria-label="View" className="flex gap-7">
          {(["plates", "list"] as const).map((v) => <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className={chip}>{v === "plates" ? "Plates" : "Index"}</button>)}
        </div>
      </div>
      <h2 className="sr-only">All projects</h2><p className="sr-only" role="status">{shown.length} projects shown</p>
      {view === "plates" ? (
        <div key={type} className="wrap grid12 settle mt-12 gap-y-16 pb-28 md:gap-y-0 md:pb-48">
          {shown.map((p, i) => (
            <div key={p.slug} className={`col-span-12 ${span[i % span.length]}`}>
              <ProjectCard project={p} ratio={p.tall && type === "All" ? "aspect-[4/5]" : "aspect-[3/2]"} sizes="(min-width: 768px) 60vw, 100vw" />
            </div>
          ))}
        </div>
      ) : (
        <div className="wrap grid12 settle mt-12 items-start pb-28 md:pb-48">
          <ul className="col-span-12 border-t border-ink lg:col-span-8">
            {shown.map((p) => (
              <li key={p.slug} className="border-b border-travertine">
                <Link href={`/projects/${p.slug}/`} onPointerEnter={() => setOn(p)} onFocus={() => setOn(p)} className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 py-5 md:grid-cols-[1.6fr_1fr_0.7fr_auto] md:py-6">
                  <span className="t-lg font-serif font-light transition-transform duration-700 ease-[var(--ease-slow)] group-hover:translate-x-3">{p.name}</span>
                  <span className="t-note hidden md:block">{p.place}</span>
                  <span className="t-note hidden md:block">{p.area}</span>
                  <span className="t-note">{p.year}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="sticky top-10 col-span-4 hidden pl-8 lg:block" aria-hidden="true">
            <Photo key={on.slug} photo={photos[on.cover]} alt="" sizes="28vw" className="settle aspect-[4/5] w-full object-cover" />
          </div>
        </div>
      )}
    </>
  );
}
