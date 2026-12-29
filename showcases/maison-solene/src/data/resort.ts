import type { PhotoName } from "./photos";

export type Hour = { id: "dawn" | "dusk" | "night"; name: string; time: string; line: string; alt: string };

/** The same terrace, photographed from one spot at three hours. */
export const hours: Hour[] = [
  { id: "dawn", name: "Dawn", time: "6:10", line: "The pool is yours until seven.", alt: "Infinity pool at dawn, pale pink sky over a calm sea, villa and palms at the right" },
  { id: "dusk", name: "Dusk", time: "18:42", line: "Lanterns are lit by hand.", alt: "Infinity pool at dusk, violet and orange sky, warmly lit two-storey villa and palms at the right" },
  { id: "night", name: "Night", time: "22:30", line: "We turn the terrace lights down for the stars.", alt: "Infinity pool at night under stars, villa glowing at the right" },
];

export type Villa = {
  slug: string; name: string; line: string; rate: number; size: string; sleeps: number; bedrooms: string; count: string;
  cover: PhotoName; alt: string; second: PhotoName; secondAlt: string; text: string[]; features: string[];
};

/** Rates are in US dollars per night and are examples. */
export const villas: Villa[] = [
  {
    slug: "cliff-villa", name: "Cliff Villa", line: "Two floors at the very edge of the terrace.", rate: 1850, size: "240 m²", sleeps: 6, bedrooms: "Three bedrooms", count: "Six villas",
    cover: "villa", alt: "Two-storey villa at dusk with daybeds beside the pool and warm light inside", second: "suite", secondAlt: "Bedroom open to a terrace and the sea",
    text: ["The Cliff Villas stand where the land stops. The lower floor opens to a shared infinity edge, the upper one belongs to the sky.", "A host looks after each villa for the whole of your stay. They will know how you take your coffee by the second morning."],
    features: ["Private terrace of 90 m²", "Dedicated host, day and night", "Outdoor stone bath", "Breakfast wherever you happen to be"],
  },
  {
    slug: "pool-pavilion", name: "Pool Pavilion", line: "One room, one pool, one horizon.", rate: 1240, size: "110 m²", sleeps: 2, bedrooms: "One bedroom", count: "Nine pavilions",
    cover: "suite", alt: "Suite with a low bed and sheer curtains, open to a plunge pool and the sea", second: "still", secondAlt: "Oranges, juice and linen on a stone table in morning light",
    text: ["A single generous room with a timber ceiling and a wall that disappears. The plunge pool begins four steps from the bed.", "Most guests who book three nights ask for a fourth. We keep one evening free between arrivals so the answer can be yes."],
    features: ["Private plunge pool", "Doors that open the full width of the room", "Four-metre curtains, drawn by hand at dusk", "Pillow library"],
  },
  {
    slug: "garden-suite", name: "Garden Suite", line: "Shade, water and birds before the sea.", rate: 780, size: "74 m²", sleeps: 3, bedrooms: "One bedroom and a daybed", count: "Twelve suites",
    cover: "still", alt: "Oranges and juice on a stone table with palm shadows across a warm plaster wall", second: "spa", secondAlt: "Vaulted stone bathhouse with a round pool",
    text: ["Set back from the cliff among date palms and citrus, the suites stay cool until late afternoon without help.", "They are the closest rooms to the bathhouse, which is worth knowing at six in the morning."],
    features: ["Walled garden with outdoor shower", "Direct path to the bathhouse", "Fruit from the trees outside your door", "Connecting rooms for families"],
  },
  {
    slug: "the-residence", name: "The Residence", line: "The founder's house, kept as she left it.", rate: 4600, size: "520 m²", sleeps: 10, bedrooms: "Five bedrooms", count: "One house",
    cover: "dusk", alt: "Villa and infinity pool at dusk with palms against a violet sky", second: "dining", secondAlt: "Long table set for dinner under woven lamps at dusk",
    text: ["Soléne built this house first and the resort around it. Her books are on the shelves and her piano is in tune.", "The Residence comes with its own kitchen, a cook who worked with her for eleven years, and a path to the cove that no other key opens."],
    features: ["Private cook and two hosts", "25-metre pool", "Path to the lower cove", "Dining for fourteen"],
  },
];

export const findVilla = (slug: string) => villas.find((v) => v.slug === slug);

export type Moment = { time: string; name: string; text: string; photo: PhotoName; alt: string; length: string };

export const day: Moment[] = [
  { time: "6:10", name: "Swim before the sun", text: "The infinity pool is kept empty until seven for anyone who wants it to themselves. Towels are warm and nobody will speak to you.", photo: "dawn", alt: "Infinity pool at dawn", length: "As long as you like" },
  { time: "8:30", name: "A slow breakfast", text: "Oranges from the lower garden, bread from the wood oven, and a table wherever you decide to sit.", photo: "still", alt: "Oranges, juice and linen in morning light", length: "Until eleven" },
  { time: "11:00", name: "The bathhouse", text: "Warm room, hot room, cold pool, then forty minutes with someone who understands shoulders.", photo: "spa", alt: "Vaulted bathhouse with a round stone pool and candles", length: "Two hours" },
  { time: "15:00", name: "Nothing at all", text: "Our most requested experience. We draw the curtains halfway and leave you alone.", photo: "suite", alt: "Suite open to the sea in the afternoon", length: "All afternoon" },
  { time: "19:30", name: "Dinner on the edge", text: "One long table on the lower terrace, set while the sky is still changing colour.", photo: "dining", alt: "Table set for dinner under woven lamps", length: "Five courses" },
  { time: "22:30", name: "Lights down", text: "The terrace goes dark and our astronomer sets up a telescope by the fire bowl.", photo: "night", alt: "Villa and pool at night under stars", length: "On clear nights" },
];

export const restaurants = [
  {
    name: "La Table Basse", kind: "Dinner on the lower terrace", hours: "19:30, one sitting", seats: "26 seats",
    text: "Five courses decided each morning when the boat comes in. There is one menu, and the kitchen is happy to change it for you.",
    menu: [["To begin", "Sea urchin, warm brioche, lemon leaf"], ["Then", "Grilled langoustine, burnt orange butter"], ["The fish", "Line-caught bream baked in salt"], ["The fire", "Lamb over vine cuttings, black garlic"], ["To finish", "Fig leaf ice cream, honey from the roof"]],
  },
  {
    name: "Bar Citron", kind: "All day, beside the pool", hours: "11:00 to late", seats: "18 seats and any daybed",
    text: "Cold plates, good ice and a short list of drinks built on the citrus we grow. Children are given their own shaker.",
    menu: [["Cold", "Tomatoes, white peach, basil salt"], ["Shared", "Flatbread, anchovy, green olive"], ["Raw", "Amberjack, preserved lemon"], ["To drink", "The Soléne: bergamot, fig leaf, soda"]],
  },
];

export const facts = [
  ["28 keys", "Six cliff villas, nine pavilions, twelve suites and one house."],
  ["40 minutes", "By our boat from the airport pier. The crossing is part of the stay."],
  ["Open all year", "Winter is quiet, clear and our own favourite season."],
] as const;
