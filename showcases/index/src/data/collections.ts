/** What the index says about each site. Names, slugs and concepts come from the shared list. */
export type Collection = {
  slug: string; text: string; signature: string; good: string; font: string; ground: string; ink: string; accent: string; colors: string[];
  /** Place on the finder: 0 quiet to 1 loud, 0 explains to 1 immerses. */
  x: number; y: number;
};
export const collections: Collection[] = [
  { slug: "atelier-form", text: "White space, one serif and photographs that turn into construction drawings under your hand.", signature: "Slide between the photo and the plan", good: "Architects, galleries, fashion, consultants", font: "var(--font-atelier)", ground: "#f3efe7", ink: "#23211e", accent: "#8c7a63", colors: ["#ffffff", "#f3efe7", "#d8cfc0", "#23211e"], x: 0.14, y: 0.36 },
  { slug: "nexora", text: "A living core in real-time 3D, and product demos that do small jobs in front of you.", signature: "Give the agent a job and watch it work", good: "Software, AI, data and engineering companies", font: "var(--font-nexora)", ground: "#04060f", ink: "#eaf1ff", accent: "#4fe3ff", colors: ["#04060f", "#2f6bff", "#4fe3ff", "#9a6bff"], x: 0.6, y: 0.53 },
  { slug: "maison-solene", text: "Dawn, dusk and night over one bay. A reservation that writes itself as a letter.", signature: "Drag the sun across the bay", good: "Hotels, restaurants, jewellery, private clubs", font: "var(--font-solene)", ground: "#0d0b09", ink: "#f4e9d4", accent: "#c79f5c", colors: ["#0d0b09", "#3a2c22", "#c79f5c", "#f4e9d4"], x: 0.3, y: 0.78 },
  { slug: "playform-studio", text: "Haircuts for a statue, posters you can throw around and a toy hidden in every project.", signature: "Give the statue a new haircut", good: "Studios, festivals, food, youth brands", font: "var(--font-playform)", ground: "#b9ff2c", ink: "#0c0a12", accent: "#6d2bff", colors: ["#0c0a12", "#6d2bff", "#b9ff2c", "#ff5cab"], x: 0.94, y: 0.62 },
  { slug: "novacare-dental", text: "Clear answers first. Point at a tooth, see what helps, choose a time, done.", signature: "Point at the tooth that hurts", good: "Clinics, law firms, finance, schools", font: "var(--font-novacare)", ground: "#eaf2fd", ink: "#12294f", accent: "#1f6fd6", colors: ["#ffffff", "#eaf2fd", "#1f6fd6", "#12294f"], x: 0.24, y: 0.08 },
  { slug: "vantor-automotive", text: "One scroll, one camera, one car. Real-time 3D that opens doors, turns to glass and drives away.", signature: "Scroll through the film, then build your own", good: "Products people want to walk around", font: "var(--font-vantor)", ground: "#000000", ink: "#f3f5f7", accent: "#a5d8ff", colors: ["#000000", "#1e2329", "#ccd2d9", "#a5d8ff"], x: 0.72, y: 0.95 },
];
