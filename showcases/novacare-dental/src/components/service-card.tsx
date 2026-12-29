import Link from "next/link";
import { Photo } from "@showcases/shared/photo";
import type { Service } from "@/data/clinic";
import { photos } from "@/data/photos";

export function ServiceCard({ service: s }: { service: Service }) {
  return (
    <Link href={`/services/${s.slug}/`} className="group flex h-full flex-col rounded-card bg-mist p-6 transition-colors hover:bg-sky">
      <Photo photo={photos[s.photo]} alt="" sizes="220px" className="mx-auto size-44 object-contain transition-transform duration-500 ease-out group-hover:-translate-y-1.5" />
      <h3 className="h-card mt-4">{s.name}</h3>
      <p className="mt-2 text-slate">{s.line}</p>
      <span className="more mt-auto pt-5">About {s.short.toLowerCase()}</span>
    </Link>
  );
}
