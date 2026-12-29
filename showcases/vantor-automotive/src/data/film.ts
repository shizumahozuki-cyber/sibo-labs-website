import type { PhotoName } from "./photos";

/** The scroll film, chapter by chapter. The same words are used when 3D is not available. */
export type Chapter = { id: string; name: string; title: string; text: string; photo: PhotoName; alt: string };
export const chapters: Chapter[] = [
  { id: "line", name: "Line", title: "Drawn in one line", text: "From the tip of the nose to the tail, the shoulder never breaks. It was the first thing we drew and the last thing anyone was allowed to touch.", photo: "side", alt: "Side view of the dark blue Vantor ONE under a strip of light" },
  { id: "seat", name: "Seat", title: "You sit in the middle", text: "The road is centred, so the driver is too. Two passengers sit half a step behind, with room for their legs on either side of you.", photo: "cabin", alt: "Driver's view from the central seat into a tunnel of light" },
  { id: "power", name: "Power", title: "The floor is the battery", text: "Thirty-two modules lie flat between the axles. Weight goes low and stays there, below your seat and nowhere else.", photo: "top", alt: "Vantor ONE seen from above" },
  { id: "motion", name: "Motion", title: "Silence, then distance", text: "No gears, no pause, no drama. Only the horizon arriving early.", photo: "tunnel", alt: "Vantor ONE driving through a tunnel with long streaks of light" },
  { id: "rear", name: "Light", title: "The last thing they see", text: "One line of light, drawn from the middle outwards every time you unlock the car.", photo: "rear", alt: "Rear of the Vantor ONE with a single red light line" },
];
