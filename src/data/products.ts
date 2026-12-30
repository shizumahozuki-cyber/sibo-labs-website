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
  /** Texts of /products/<slug>. Write "would" for a concept, and only describe what really exists as existing. */
  page: {
    headline: string;
    summary: string;
    problem: { title: string; signals: string[] };
    steps: { name: string; text: string }[];
    audience: string[];
    today: string;
    questions: { q: string; a: string }[];
    /** What clients can already order from Sibo Labs today. */
    service: { slug: string; text: string };
  };
};

/**
 * Statuses confirmed by Sibo Labs in December 2026: SiboOS is being built, the other two are ideas.
 * Add, remove or reorder entries here. The homepage, /products, the product pages, the menu and the sitemap follow.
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
    page: {
      headline: "Let routine work run itself.",
      summary: "SiboFlow is our idea for a simple way to automate everyday work. You would describe a task in plain steps, connect the tools you already use, and see every run.",
      problem: { title: "Small tasks that eat the day", signals: ["The same details get typed into three different tools.", "A new lead waits because nobody saw the message.", "Nobody is sure whether the reminder went out."] },
      steps: [
        { name: "Choose what starts it", text: "A form, a booking, a date or a payment." },
        { name: "Add the steps", text: "Plain actions such as send, save, remind and wait." },
        { name: "See every run", text: "A list of what happened, with anything that needs a person marked clearly." },
      ],
      audience: ["Small teams without a technical person", "Businesses that work from forms, chats and spreadsheets", "Owners who want to know that a task was really done"],
      today: "SiboFlow is a concept. We are defining the problem and testing the idea. There is nothing to install or buy yet.",
      questions: [
        { q: "When can I use it?", a: "There is no date yet. People on the waitlist hear from us first when there is something to try." },
        { q: "What will it cost?", a: "We have not set a price. Joining the waitlist is free and does not commit you to anything." },
        { q: "Can I automate something now?", a: "Yes. We already build custom automation for clients, using the tools they have." },
      ],
      service: { slug: "automation", text: "We build custom automation around the tools you already use." },
    },
  },
  {
    slug: "siboos",
    name: "SiboOS",
    category: "Business platform",
    status: "In Development",
    description: "The platform we are building so a growing business can run its core operations in one place.",
    intent: ["Bring clients, work and records together", "Start with one module and add more", "Give each role its own view"],
    logo: null, glyph: "os", screenshots: [], website: null,
    page: {
      headline: "Run the business from one place.",
      summary: "SiboOS is the platform we are building for growing businesses. The aim is to keep clients, work and records together, with a view that fits each role.",
      problem: { title: "When a business outgrows its spreadsheets", signals: ["Client details are spread over chats, notebooks and old files.", "Only one person knows where a job stands.", "Every report starts with copying numbers by hand."] },
      steps: [
        { name: "Start with one module", text: "Begin with the part that causes the most trouble, such as clients or projects." },
        { name: "Add more when you need them", text: "Modules share the same records, so details are entered once." },
        { name: "Give each role its own view", text: "Owners, staff and partners see what they need for their work." },
      ],
      audience: ["Service businesses with several jobs running at once", "Teams that are moving away from paper and spreadsheets", "Owners who need an overview without asking around"],
      today: "SiboOS is in development. We are building it now, and it is not ready to use. We have not announced a launch date.",
      questions: [
        { q: "When can I use it?", a: "We have not announced a date. People on the waitlist hear from us first when a part is ready to try." },
        { q: "Which part comes first?", a: "Tell us which part you need most when you join the waitlist. Your answer helps us set the order." },
        { q: "What will it cost?", a: "We have not set a price. Joining the waitlist is free and does not commit you to anything." },
        { q: "We need a system now. Can you help?", a: "Yes. We already build business systems around the way a company works." },
      ],
      service: { slug: "systems", text: "We build business systems around the way your company already works." },
    },
  },
  {
    slug: "siboai",
    name: "SiboAI",
    category: "AI assistant",
    status: "Concept",
    description: "An idea for a business assistant that answers from a company's own approved content.",
    intent: ["Answer from approved information", "Hand over to a person when needed", "Work across website and chat"],
    logo: null, glyph: "ai", screenshots: [], website: null,
    page: {
      headline: "Answers from your own information.",
      summary: "SiboAI is our idea for a business assistant that would answer only from content you have approved, and pass the conversation to a person when it should.",
      problem: { title: "The same questions, every day", signals: ["Your team answers the same questions again and again.", "Customers who write in the evening wait until morning.", "General chatbots guess when they do not know."] },
      steps: [
        { name: "Approve the content", text: "You choose the pages, prices and policies it may use." },
        { name: "It answers from that", text: "Each answer would show which approved text it came from." },
        { name: "A person takes over", text: "When the answer is not there, it says so and passes the question on." },
      ],
      audience: ["Clinics, shops and agencies with many repeat questions", "Teams that cannot answer messages around the clock", "Companies that need to control what is said in their name"],
      today: "SiboAI is a concept. We are defining the problem and testing the idea. It is separate from the Sibo chat on this website, which gives prepared answers.",
      questions: [
        { q: "When can I use it?", a: "There is no date yet. People on the waitlist hear from us first when there is something to try." },
        { q: "Is the Sibo chat on this website SiboAI?", a: "No. The chat here gives prepared answers inside your browser. It is not connected to an AI service." },
        { q: "What will it cost?", a: "We have not set a price. Joining the waitlist is free and does not commit you to anything." },
        { q: "Can you build an assistant for us now?", a: "Yes. We already build assistants that work from a company's approved information." },
      ],
      service: { slug: "ai", text: "We build AI assistants that work from your approved information." },
    },
  },
];
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const statusMeaning: Record<ProductStatus, string> = {
  Concept: "We are defining the problem and testing the idea.",
  "In Development": "We are building it. It is not ready to use.",
  Beta: "Selected users can try it and give feedback.",
  Available: "Anyone can sign up or buy it.",
};
