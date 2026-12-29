import type { PhotoName } from "./photos";

export type Paint = { id: string; name: string; base: string; flake: string; note: string };
export const paints: Paint[] = [
  { id: "current", name: "Deep Current", base: "#0a1a2e", flake: "#6d9ccf", note: "Blue that only shows itself in moving light." },
  { id: "silver", name: "Raw Silver", base: "#7d858d", flake: "#f2f6fa", note: "Three coats, no colour, all shape." },
  { id: "flare", name: "Flare", base: "#b83205", flake: "#ff9a45", note: "Copper dust under a hot orange." },
  { id: "basalt", name: "Basalt", base: "#0b0c0e", flake: "#59626d", note: "Almost black. Almost." },
  { id: "salt", name: "Salt", base: "#bdb9ae", flake: "#ffffff", note: "Warm white with a dry, mineral edge." },
];
export type Cabin = { id: string; name: string; color: string };
export const cabins: Cabin[] = [
  { id: "graphite", name: "Graphite", color: "#23272c" }, { id: "sand", name: "Sand", color: "#b8a68a" }, { id: "oxide", name: "Oxide", color: "#6e2414" },
];
export type Wheel = { id: string; name: string; rim: string; caliper: string };
export const wheels: Wheel[] = [
  { id: "machined", name: "Machined", rim: "#c9ced4", caliper: "#2f8dff" }, { id: "black", name: "Black", rim: "#1a1d21", caliper: "#ff5a1f" }, { id: "bronze", name: "Bronze", rim: "#8a6a46", caliper: "#d9dee4" },
];

export type Edition = {
  slug: string; name: string; short: string; line: string; about: string; paint: string; wheel: string; cabin: string; wing: boolean; photo: PhotoName;
  motors: number; kw: number; torque: number; zero: number; top: number; range: number; battery: number; mass: number; grip: number; corner: number; price: number; extra: string[];
};
/**
 * All figures are fictional design targets for a fictional car.
 * They agree with src/lib/physics.ts: 0 to 100 km/h on dry ground, and range at a steady 110 km/h and 20 degrees.
 */
export const editions: Edition[] = [
  { slug: "one", name: "Vantor ONE", short: "ONE", line: "The driver sits in the middle. Everything follows from that.", about: "Two motors, one long battery and three seats in an arrow. ONE is the car the company was founded to build.", paint: "current", wheel: "machined", cabin: "graphite", wing: false, photo: "side", motors: 2, kw: 480, torque: 780, zero: 3.3, top: 250, range: 620, battery: 98, mass: 1890, grip: 1.04, corner: 1.04, price: 118000, extra: ["Central driving seat, two passengers behind the shoulder line", "Adaptive air springs", "Glass roof that dims by itself"] },
  { slug: "one-s", name: "Vantor ONE S", short: "ONE S", line: "A third motor, and the same silence.", about: "Each rear wheel gets its own motor, so the car can turn itself into a corner without touching a brake.", paint: "silver", wheel: "machined", cabin: "sand", wing: false, photo: "sides", motors: 3, kw: 620, torque: 1040, zero: 2.7, top: 280, range: 590, battery: 98, mass: 1935, grip: 1.27, corner: 1.1, price: 142000, extra: ["One motor for each rear wheel", "Rear steering up to four degrees", "Carbon ceramic brakes"] },
  { slug: "one-r", name: "Vantor ONE R", short: "ONE R", line: "Lighter, louder in the corners, with a wing that earns its place.", about: "The track edition loses 120 kilograms and gains a fixed wing, a splitter and tyres that prefer it warm.", paint: "flare", wheel: "black", cabin: "graphite", wing: true, photo: "sider", motors: 3, kw: 740, torque: 1180, zero: 2.3, top: 300, range: 480, battery: 98, mass: 1815, grip: 1.455, corner: 1.2, price: 186000, extra: ["Fixed rear wing and splitter", "Cup tyres, warmed before you arrive", "Two seats deleted, one kept"] },
];
export const findEdition = (slug: string) => editions.find((e) => e.slug === slug);
export const money = (n: number) => `$${n.toLocaleString("en-US")}`;

export type Build = { edition: string; paint: string; wheel: string; cabin: string };
export const buildOf = (e: Edition): Build => ({ edition: e.slug, paint: e.paint, wheel: e.wheel, cabin: e.cabin });
export const BUILD_KEY = "vantor-build";
