import { photos, type PhotoName } from "./photos";

export type Drawing = {
  id: string;
  label: string;
  photo: PhotoName;
  /** Real dimension shown under the drawing, and the stretch it spans in percent of the width. */
  dimension?: string;
  span?: [number, number];
  note: string;
  /** Room names placed over the drawing, in percent of its width and height. */
  rooms?: { name: string; x: number; y: number }[];
};

export type Project = {
  slug: string;
  name: string;
  type: "House" | "Interior" | "Public";
  place: string;
  year: string;
  area: string;
  line: string;
  cover: PhotoName;
  coverDrawing?: PhotoName;
  alt: string;
  intro: string;
  story: string[];
  facts: [string, string][];
  materials: { name: string; text: string; photo: PhotoName }[];
  drawings: Drawing[];
  tall?: boolean;
};

export const projects: Project[] = [
  {
    slug: "ridge-house",
    name: "Ridge House",
    type: "House",
    place: "Halden Ridge",
    year: "2024",
    area: "318 m²",
    line: "A concrete room held out over a meadow.",
    cover: "ridge",
    coverDrawing: "ridge-drawing",
    alt: "Concrete house with an upper floor cantilevered over a grass meadow, lit from inside in the early evening",
    intro: "The owners asked for a house that would leave the meadow alone. We lifted the bedrooms into a single concrete tube and let the grass run underneath.",
    story: [
      "The upper floor is 18.7 metres long and rests on one board-marked wall. Everything structural happens in that wall and in the two slabs, so the glass has nothing to carry and the corners can stay open.",
      "Living rooms sit below, set back under the overhang where the summer sun cannot reach them. In winter the light comes in low, crosses the travertine floor and warms the wall behind.",
      "Vertical oak fins shade the study. They were cut from trees felled on the site by a storm the year before construction began.",
    ],
    facts: [["Client", "Private"], ["Structure", "In-situ concrete"], ["Heating", "Ground source"], ["Completed", "2024"]],
    materials: [
      { name: "Cast concrete", text: "Two formwork patterns: large panels above, narrow boards on the one wall that carries the house.", photo: "m-concrete" },
      { name: "Oak", text: "Soffits, fins and the library wall, all from the same felling.", photo: "m-oak" },
      { name: "Travertine", text: "One floor, inside and out, with no step between them.", photo: "m-travertine" },
    ],
    drawings: [
      { id: "section", label: "Section", photo: "ridge-section", dimension: "18.7 m", span: [24.3, 91.1], note: "Cut through the stair. The upper floor projects 8.6 m beyond its only wall." },
      { id: "upper", label: "Upper floor", photo: "ridge-plan-upper", dimension: "18.7 m", span: [22.3, 94.2], note: "Bedroom at the open end, study at the other, bath and stair between them.", rooms: [{ name: "Bedroom", x: 49, y: 62 }, { name: "Bath", x: 60, y: 26 }, { name: "Guest", x: 71, y: 62 }, { name: "Study", x: 88, y: 40 }] },
      { id: "ground", label: "Ground floor", photo: "ridge-plan-ground", dimension: "18.5 m", span: [28.8, 100], note: "Living, dining and kitchen in one room, with the terrace under the overhang.", rooms: [{ name: "Terrace", x: 47, y: 38 }, { name: "Living", x: 71, y: 62 }, { name: "Kitchen", x: 85, y: 33 }] },
      { id: "elevation", label: "Elevation", photo: "ridge-elevation", dimension: "18.7 m", span: [24.3, 91.1], note: "South side, drawn with the ash trees that decided where the house could go." },
    ],
  },
  {
    slug: "court-house",
    name: "Court House",
    type: "House",
    place: "Port Alda",
    year: "2023",
    area: "264 m²",
    line: "Four white walls around one tree.",
    cover: "court",
    coverDrawing: "court-drawing",
    alt: "White-walled courtyard with a single tree, travertine paving and a still pool in the foreground",
    intro: "On a narrow street with neighbours on three sides, the best view was the one we could make ourselves.",
    story: [
      "The house turns its back to the street and opens to a court with a single ash tree. Every room looks at it, so the seasons do the decorating.",
      "Walls are lime plaster on brick, left thick enough to keep the rooms cool until late afternoon. The west wall rises sixty centimetres above the others to catch the tree's shadow.",
      "A shallow pool runs along the entrance path. It is the first thing you hear and the last thing the light leaves.",
    ],
    facts: [["Client", "Private"], ["Structure", "Brick and lime"], ["Cooling", "Passive"], ["Completed", "2023"]],
    materials: [
      { name: "Lime plaster", text: "Three coats, tinted with the sand from the excavation.", photo: "m-plaster" },
      { name: "Travertine", text: "Paving, bench and pool edge, cut from two blocks.", photo: "m-travertine" },
      { name: "Blackened steel", text: "Columns and window frames, kept as thin as the glass allows.", photo: "m-steel" },
    ],
    drawings: [
      { id: "plan", label: "Plan", photo: "court-plan", dimension: "16.4 m", note: "Rooms wrap two sides of the court. The other two are walls and shade." },
      { id: "section", label: "Section", photo: "court-section", dimension: "16.4 m", span: [7, 88.8], note: "Cut across the court, looking toward the dining room." },
    ],
  },
  {
    slug: "lake-barn",
    name: "Lake Barn",
    type: "House",
    place: "Lake Orrin",
    year: "2022",
    area: "142 m²",
    line: "A dark gable and its reflection.",
    cover: "barn",
    coverDrawing: "barn-drawing",
    alt: "Black timber barn on the edge of a still lake at dawn, warm light in its windows, pines in mist behind",
    intro: "A weekend house that keeps the outline of the boat shed it replaced and gives the lake the longest wall.",
    story: [
      "Outside, larch boards are charred until they no longer need paint. Inside, everything is pale pine, so the house reads as a lantern after dark.",
      "The plan is one long room with a chimney standing in it. Bedrooms are at the quiet end, behind a wall that stops short of the roof.",
      "The deck stands on seven piles. If the lake rises, the house will notice before the owners do.",
    ],
    facts: [["Client", "Private"], ["Structure", "Glulam frame"], ["Cladding", "Charred larch"], ["Completed", "2022"]],
    materials: [
      { name: "Charred larch", text: "Burned, brushed and oiled by the carpenter who built the frame.", photo: "m-larch" },
      { name: "Pine", text: "Walls, ceiling and floor in one species so the light has nothing to argue with.", photo: "m-pine" },
      { name: "Raw concrete", text: "The plinth and the chimney, nothing else.", photo: "m-plinth" },
    ],
    drawings: [
      { id: "plan", label: "Plan", photo: "barn-plan", dimension: "15 m", span: [14.3, 100], note: "One room, one chimney, one wall for sleeping behind." },
      { id: "elevation", label: "Elevation", photo: "barn-elevation", dimension: "15 m", span: [22.9, 85.4], note: "Lake side. The deck sits 56 cm above the usual waterline." },
    ],
  },
  {
    slug: "arcade-pavilion",
    name: "Arcade Pavilion",
    type: "Public",
    place: "Serra Vell",
    year: "2021",
    area: "196 m²",
    line: "Eighteen arches for shade and conversation.",
    cover: "arcade",
    coverDrawing: "arcade-drawing",
    alt: "Long travertine arcade with rounded arches casting low evening shadows across a stone floor",
    intro: "The village had a square and no shade. We built the shade first and let people decide what it was for.",
    story: [
      "Two rows of nine arches carry a plain plastered roof. The spacing comes from a market stall, a bench and a person walking past both.",
      "Each arch is cut from solid travertine blocks that a small crew could lift. The joints are visible because the work was.",
      "On Saturdays it is a market. The rest of the week it is a place to wait, which turns out to be what most squares are missing.",
    ],
    facts: [["Client", "Municipality of Serra Vell"], ["Structure", "Load-bearing stone"], ["Span", "2.3 m per arch"], ["Completed", "2021"]],
    materials: [
      { name: "Solid travertine", text: "Seventy centimetres thick, unfilled and unsealed.", photo: "m-travertine" },
      { name: "Lime render", text: "The ceiling, bright enough to reflect light back into the arches.", photo: "m-plaster" },
    ],
    drawings: [
      { id: "elevation", label: "Elevation", photo: "arcade-elevation", dimension: "26.2 m", span: [11.5, 90.9], note: "Nine arches on each side, with the end wall and its bench at the left." },
      { id: "plan", label: "Plan", photo: "arcade-plan", dimension: "26.2 m", note: "Two walls and a floor. The end wall leaves a gap for the view." },
    ],
    tall: true,
  },
  {
    slug: "library-apartment",
    name: "Library Apartment",
    type: "Interior",
    place: "Old Town, Port Alda",
    year: "2024",
    area: "88 m²",
    line: "A home arranged around four hundred books.",
    cover: "reading",
    alt: "Reading room with a linen sofa, a wall of oak bookshelves and afternoon sun across a woven rug",
    intro: "Two retired teachers, one long room and more books than walls. We gave the books the best wall and everything else fell into place.",
    story: [
      "The apartment had been divided four times. We took out three partitions and kept one, which now holds the kitchen on its far side.",
      "Shelves are oak, built on site, and deep enough for two rows. The lowest one is a bench. The highest needs a ladder, which the owners said was the point.",
      "Windows were restored, not replaced. Their reveals are forty-five centimetres deep, so the afternoon arrives in slices.",
    ],
    facts: [["Client", "Private"], ["Scope", "Interior and joinery"], ["Building", "1911, restored"], ["Completed", "2024"]],
    materials: [
      { name: "Oak joinery", text: "Oiled, not lacquered, so it can be repaired with a cloth.", photo: "m-oak" },
      { name: "Linen", text: "Upholstery and curtains, washed before cutting.", photo: "m-linen" },
      { name: "Travertine", text: "One low table, turned from an offcut of the Court House paving.", photo: "m-travertine" },
    ],
    drawings: [],
  },
];

export const findProject = (slug: string) => projects.find((p) => p.slug === slug);
export const nextProject = (slug: string) => projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];
export { photos };
