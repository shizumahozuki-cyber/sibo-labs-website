/** Every showcase, in display order. The index, the demo bar and the build scripts read this list. */
export type Showcase = {
  slug: string;
  name: string;
  collection: string;
  concept: string;
  port: number;
};

export const showcases: Showcase[] = [
  { slug: "atelier-form", name: "Atelier Form", collection: "Minimalist", concept: "Architecture and interior design studio", port: 3101 },
  { slug: "nexora", name: "Nexora", collection: "Futuristic", concept: "AI and technology company", port: 3102 },
  { slug: "maison-solene", name: "Maison Soléne", collection: "Luxury", concept: "Exclusive luxury resort", port: 3103 },
  { slug: "playform-studio", name: "Playform Studio", collection: "Creative", concept: "Branding and digital design studio", port: 3104 },
  { slug: "novacare-dental", name: "Novacare Dental", collection: "Business / Corporate", concept: "Dental and healthcare clinic", port: 3105 },
  { slug: "vantor-automotive", name: "Vantor Automotive", collection: "Immersive / Experiential", concept: "Electric automotive brand", port: 3106 },
];

const ROOT = process.env.NEXT_PUBLIC_SHOWCASES_ROOT;
const FILE = process.env.NEXT_PUBLIC_PORTABLE ? "index.html" : "";

/** Address of another showcase. Without NEXT_PUBLIC_SHOWCASES_ROOT, links go to the local dev ports. */
export function siteHref(slug: string) {
  const site = showcases.find((s) => s.slug === slug);
  return ROOT === undefined ? `http://localhost:${site?.port ?? 3100}/` : `${ROOT}/${slug}/${FILE}`;
}

export function indexHref() {
  return ROOT === undefined ? "http://localhost:3100/" : `${ROOT}/${FILE}`;
}
