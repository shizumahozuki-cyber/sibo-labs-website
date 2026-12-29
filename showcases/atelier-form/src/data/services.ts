import type { PhotoName } from "./photos";

export type Service = { id: string; name: string; line: string; text: string; includes: string[]; length: string; photo: PhotoName; alt: string };

export const services: Service[] = [
  {
    id: "architecture",
    name: "Residential architecture",
    line: "New houses, from the first walk on the site to the day you get the keys.",
    text: "We take on four houses a year. One partner stays with each from the first sketch to the last door handle.",
    includes: ["Site and feasibility study", "Concept, planning and technical design", "Consultant coordination", "Weekly site visits during construction"],
    length: "18 to 30 months",
    photo: "ridge",
    alt: "Ridge House seen from the meadow",
  },
  {
    id: "interiors",
    name: "Interior design",
    line: "Rooms with fewer things in them, each one chosen for a reason.",
    text: "Joinery, lighting, materials and furniture, drawn together so nothing looks added later.",
    includes: ["Layout and joinery drawings", "Material and lighting schedules", "Furniture selection and purchasing", "Installation and styling"],
    length: "4 to 10 months",
    photo: "reading",
    alt: "Reading room of the Library Apartment",
  },
  {
    id: "renovation",
    name: "Renovation and extension",
    line: "Working out what an old building already does well, then helping it.",
    text: "We measure first and draw second. Most projects end up removing more than they add.",
    includes: ["Measured survey", "Structural and heritage review", "Phased construction plan", "Restoration of original elements"],
    length: "8 to 18 months",
    photo: "stair",
    alt: "Concrete stair rising under a round skylight",
  },
  {
    id: "public",
    name: "Small public buildings",
    line: "Pavilions, libraries, chapels and markets for people who share them.",
    text: "Modest budgets, long lives. We design for the caretaker as carefully as for the opening day.",
    includes: ["Community workshops", "Competition and tender drawings", "Maintenance plan", "Long-term building review"],
    length: "12 to 24 months",
    photo: "arcade",
    alt: "Arcade Pavilion in evening light",
  },
];
