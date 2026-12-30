import type { MetadataRoute } from "next";
import { industries } from "@/data/industries";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/solutions", ...services.map((s) => `/solutions/${s.slug}`), "/products", ...products.map((p) => `/products/${p.slug}`), "/showcases/", "/industries", ...industries.map((i) => `/industries/${i.slug}`), "/partners", "/about", "/contact", "/privacy", "/terms"];
  return paths.map((p) => ({ url: new URL(p, site.url).toString(), priority: p === "/" ? 1 : p.split("/").length > 2 ? 0.7 : 0.8 }));
}
