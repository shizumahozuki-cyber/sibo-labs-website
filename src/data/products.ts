export const productStatuses = ["Concept", "In Development", "Beta", "Available"] as const;
export type ProductStatus = (typeof productStatuses)[number];

export type Product = {
  slug: string;
  name: string;
  category: string;
  /** Keep this truthful: it drives the status shown to visitors. */
  status: ProductStatus;
  description: string;
  intent: string[];
  /** Path to a logo in /public/products, or null for the default glyph. */
  logo: string | null;
  glyph: "flow" | "os" | "ai";
  /** Paths to screenshots in /public/products. Empty shows a marked placeholder. */
  screenshots: { src: string; alt: string }[];
  website: string | null;
};

/**
 * Names come from the Sibo Labs design reference. Every entry is set to "Concept"
 * until Sibo Labs confirms otherwise. Add, remove or reorder entries here and the
 * homepage showcase and /products update by themselves.
 */
export const products: Product[] = [
  {
    slug: "siboflow",
    name: "SiboFlow",
    category: "Workflow automation",
    status: "Concept",
    description: "An idea for automating everyday business workflows without heavy setup.",
    intent: ["Connect everyday business tools", "Build workflows from plain steps", "See what ran and what needs attention"],
    logo: null, glyph: "flow", screenshots: [], website: null,
  },
  {
    slug: "siboos",
    name: "SiboOS",
    category: "Business platform",
    status: "Concept",
    description: "An idea for one platform where a growing business can run its core operations.",
    intent: ["Bring clients, work and records together", "Start with one module and add more", "Give each role its own view"],
    logo: null, glyph: "os", screenshots: [], website: null,
  },
  {
    slug: "siboai",
    name: "SiboAI",
    category: "AI assistant",
    status: "Concept",
    description: "An idea for a business assistant that answers from a company's own approved content.",
    intent: ["Answer from approved information", "Hand over to a person when needed", "Work across website and chat"],
    logo: null, glyph: "ai", screenshots: [], website: null,
  },
];
