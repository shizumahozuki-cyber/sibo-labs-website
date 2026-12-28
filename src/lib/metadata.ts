import type { Metadata } from "next";
import { site } from "@/data/site";

const preview = { url: "/images/social-preview.png", width: 1200, height: 630, alt: "Sibo, the Sibo Labs robot, beside the words Build smarter. Grow beyond." };

export function pageMeta(title: string, description: string, path: string, extra: Metadata = {}): Metadata {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${site.name}`, description, url: path, siteName: site.name, locale: site.locale, type: "website", images: [preview] },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: [preview] },
    ...extra,
  };
}
