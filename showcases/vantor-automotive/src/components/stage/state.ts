import type { Build } from "@/data/cars";

/** Everything the 3D stage reads each frame. Plain numbers, so GSAP can animate them without re-rendering React. */
export type Stage = {
  cam: { x: number; y: number; z: number; tx: number; ty: number; tz: number; fov: number };
  /** Moves the picture inside the frame: fractions of the width and height. */
  shift: { x: number; y: number };
  yaw: number; hall: number; studio: number; env: number; doors: number; head: number; tail: number; draw: number; xray: number; speed: number;
  /** Position of the light bar that travels over the car, front (3) to rear (-3), and its strength. */
  sweep: number; sweepOn: number;
  /** Extra turn by dragging. */
  drag: { on: boolean; held: boolean; x: number; v: number };
  /** Idle rotation speed in radians per second. */
  idle: number;
  steer: number;
  /** Raises the picture on tall screens, where the words sit below the car. */
  lift: number;
  /** 1 is tinted glass, 0 is clear. Clear glass also turns the cabin light on. */
  glass: number;
  /** Used by the opening only: brings up the pavilion and the lamps without disturbing the scroll timeline. */
  gain: { hall: number; head: number };
};
export const stage = (over: Partial<Stage> = {}): Stage => ({
  cam: { x: -4.35, y: 0.62, z: 6.35, tx: -0.2, ty: 0.62, tz: 0, fov: 31 }, shift: { x: 0, y: 0 }, yaw: 0, hall: 0, studio: 1, env: 1, doors: 0, head: 1, tail: 1, draw: 1, xray: 0, speed: 0,
  sweep: 0, sweepOn: 0, drag: { on: false, held: false, x: 0, v: 0 }, idle: 0, steer: 0, lift: 0, glass: 1, gain: { hall: 1, head: 1 }, ...over,
});
export type StageProps = { state: React.RefObject<Stage>; build: Build; wing: boolean };
