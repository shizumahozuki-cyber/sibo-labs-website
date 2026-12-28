import Image from "next/image";
import { ViewTransition } from "react";

/** Rendered 3D object. With `morph`, it carries over from a card to its detail page. */
export function BrandObject({ name, size = 320, className, morph, eager }: { name: string; size?: number; className?: string; morph?: boolean; eager?: boolean }) {
  const img = (
    <Image src={`/objects/${name}.webp`} alt="" width={640} height={640} sizes={`${size}px`} className={className} {...(eager ? { preload: true, fetchPriority: "high" as const } : {})} />
  );
  return morph ? <ViewTransition name={`object-${name}`} share="morph" default="none">{img}</ViewTransition> : img;
}
