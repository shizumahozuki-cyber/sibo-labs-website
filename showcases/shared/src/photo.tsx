"use client";

// A client component on purpose: linked pages are prefetched, and their large first images should not be.
import type { CSSProperties } from "react";
import { asset } from "./asset";

export type PhotoSource = { src: string; w: number; h: number; widths: readonly number[] };

type Props = {
  photo: PhotoSource;
  alt: string;
  sizes?: string;
  className?: string;
  style?: CSSProperties;
  /** Load immediately. Use for the first image on a page only. */
  priority?: boolean;
};

/** Responsive WebP image. Files and sizes are produced by tools/images.py. */
export function Photo({ photo, alt, sizes = "100vw", className, style, priority }: Props) {
  const url = (w: number) => asset(`${photo.src}-${w}.webp`);
  const largest = photo.widths[photo.widths.length - 1];
  return (
    <img
      src={url(largest)}
      srcSet={photo.widths.map((w) => `${url(w)} ${w}w`).join(", ")}
      sizes={sizes}
      width={photo.w}
      height={photo.h}
      alt={alt}
      className={className}
      style={style}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      draggable={false}
    />
  );
}
