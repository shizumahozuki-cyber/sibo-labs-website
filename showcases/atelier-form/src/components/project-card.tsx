import Link from "next/link";
import { Photo } from "@showcases/shared/photo";
import { photos } from "@/data/photos";
import type { Project } from "@/data/projects";

export function ProjectCard({ project: p, className = "", ratio = "aspect-[3/2]", sizes = "(min-width: 900px) 50vw, 100vw" }: { project: Project; className?: string; ratio?: string; sizes?: string }) {
  return (
    <Link href={`/projects/${p.slug}/`} className={`group block ${className}`}>
      <div className={`plate ${ratio}`}>
        <Photo photo={photos[p.cover]} alt={p.alt} sizes={sizes} />
        {p.coverDrawing && <Photo photo={photos[p.coverDrawing]} alt="" sizes={sizes} className="plate-drawing" />}
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-6">
        <h3 className="t-md">{p.name}</h3>
        <span className="t-note shrink-0">{p.place}, {p.year}</span>
      </div>
      <p className="t-note mt-1">{p.line}</p>
    </Link>
  );
}
