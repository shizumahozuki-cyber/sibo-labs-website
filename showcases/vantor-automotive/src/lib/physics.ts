import type { Edition } from "@/data/cars";

/** Small vehicle model used by the launch, lap, range and charging tools. SI units inside. */
const G = 9.81, RHO = 1.2, CDA = 0.47, CRR = 0.0105, DRIVER = 75;
const LAUNCH = 0.86;     // share of the tyre grip a launch can use
const DRIVE = 0.92;      // battery to wheel

export type Surface = { id: string; name: string; grip: number };
export const surfaces: Surface[] = [{ id: "dry", name: "Dry", grip: 1 }, { id: "wet", name: "Wet", grip: 0.68 }, { id: "snow", name: "Snow", grip: 0.3 }];

export type Launch = { t: number[]; v: number[]; g: number[]; d: number[]; to100: number; to200: number | null };
/** Full-throttle start, stepped every 10 ms until 200 km/h or 14 seconds. */
export function launch(e: Edition, surface: number): Launch {
  const m = e.mass + DRIVER, P = e.kw * 1000 * DRIVE, dt = 0.01; let v = 0, d = 0, to100 = 0; let to200: number | null = null; const out: Launch = { t: [0], v: [0], g: [0], d: [0], to100: 0, to200: null };
  const wing = e.wing ? 0.00012 : 0.00002;
  for (let i = 1; i <= 1400; i++) {
    const ramp = Math.min(1, (i * dt) / 0.16); const grip = e.grip * surface * LAUNCH * G * (1 + wing * v * v); const push = Math.min(grip, P / (m * Math.max(v, 1))) * ramp;
    const a = push - (0.5 * RHO * CDA * v * v) / m - CRR * G; v = Math.min(e.top / 3.6, Math.max(0, v + a * dt)); d += v * dt; const t = i * dt;
    if (!to100 && v >= 27.778) to100 = t; if (to200 === null && v >= 55.556) to200 = t;
    if (i % 4 === 0) { out.t.push(t); out.v.push(v * 3.6); out.g.push(a / G); out.d.push(d); } if (to200 !== null && t > to200 + 0.1) break;
  }
  return { ...out, to100, to200 };
}

export type LapPoint = { x: number; y: number; v: number; t: number; s: number };
/** Fastest possible speed at every point of a closed track: cornering limit first, then braking backwards, then power forwards. */
export function lap(e: Edition, track: { x: number; y: number }[], length: number): { points: LapPoint[]; time: number; top: number; slow: number } {
  const n = track.length; const seg: number[] = []; let raw = 0; for (let i = 0; i < n; i++) { const a = track[i], b = track[(i + 1) % n]; const q = Math.hypot(b.x - a.x, b.y - a.y); seg.push(q); raw += q; } const k = length / raw;
  const m = e.mass + DRIVER, P = e.kw * 1000 * DRIVE, wing = e.wing ? 0.00024 : 0.00004; const cap: number[] = [];
  for (let i = 0; i < n; i++) { const a = track[(i - 2 + n) % n], b = track[i], c = track[(i + 2) % n]; const ab = Math.hypot(b.x - a.x, b.y - a.y), bc = Math.hypot(c.x - b.x, c.y - b.y), ca = Math.hypot(a.x - c.x, a.y - c.y); const area = Math.abs((b.x - a.x) * (c.y - a.y) - (c.x - a.x) * (b.y - a.y)) / 2; const bend = (4 * area) / Math.max(1e-6, ab * bc * ca) / k; const g = e.corner * G * 0.94; const free = g / Math.max(1e-6, bend - g * wing); cap.push(Math.min(e.top / 3.6, free > 0 ? Math.sqrt(free) : e.top / 3.6)); }
  const v = [...cap];
  for (let lapNo = 0; lapNo < 2; lapNo++) {
    for (let i = n - 1; i >= 0; i--) { const j = (i + 1) % n; const stop = e.corner * G * 1.02 * (1 + wing * v[j] * v[j]); v[i] = Math.min(v[i], Math.sqrt(v[j] * v[j] + 2 * stop * seg[i] * k)); }
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; const a = Math.max(0.2, Math.min(e.grip * G * LAUNCH, P / (m * Math.max(v[i], 5))) - (0.5 * RHO * CDA * v[i] * v[i]) / m); v[j] = Math.min(v[j], Math.sqrt(v[i] * v[i] + 2 * a * seg[i] * k)); }
  }
  let t = 0, s = 0; const points = track.map((p, i) => { const out = { ...p, v: v[i] * 3.6, t, s }; const j = (i + 1) % n; t += (seg[i] * k) / Math.max(1, (v[i] + v[j]) / 2); s += seg[i] * k; return out; });
  return { points, time: t, top: Math.max(...v) * 3.6, slow: Math.min(...v) * 3.6 };
}

/** Range in km for a steady speed and an outside temperature. */
export function range(e: Edition, kmh: number, celsius: number) {
  const v = kmh / 3.6, m = e.mass + DRIVER, tyres = e.wing ? 1.42 : e.motors > 2 ? 1.08 : 1; const air = RHO * (293 / (273 + celsius)); const force = 0.5 * air * CDA * (e.wing ? 1.24 : 1) * v * v + m * G * CRR * tyres;
  const climate = 280 + Math.max(0, 19 - celsius) * 95 + Math.max(0, celsius - 24) * 85; const usable = e.battery * 0.96 * (celsius < 10 ? 1 - (10 - celsius) * 0.0045 : 1);
  const watts = (force * v) / 0.87 + climate; return (usable * 1000 * kmh) / watts;
}

/** Charging power in kW at a state of charge from 0 to 100. */
export function power(soc: number) { const p = soc < 6 ? 190 + soc * 25 : soc < 42 ? 340 : soc < 80 ? 340 - ((soc - 42) / 38) * 190 : Math.max(18, 150 - ((soc - 80) / 20) * 132); return p; }
export function charge(e: Edition, from: number, to: number) { let min = 0; for (let s = from; s < to; s += 0.5) min += ((e.battery * 0.005) / power(s + 0.25)) * 60 / 0.95; return min; }
