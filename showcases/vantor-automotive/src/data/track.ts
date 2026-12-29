/** Vantor's own test loop, drawn as corner points and smoothed into a closed line. Coordinates fit a 1000 by 560 drawing. */
const corners: [number, number][] = [[120, 452], [300, 470], [520, 474], [742, 470], [868, 440], [902, 356], [846, 296], [742, 300], [684, 268], [700, 196], [786, 150], [772, 84], [668, 62], [560, 104], [512, 196], [440, 256], [352, 236], [330, 160], [262, 92], [152, 96], [92, 168], [112, 262], [82, 352]];
export const TRACK_KM = 4.6;
function smooth(p: [number, number][], per: number) {
  const n = p.length, out: { x: number; y: number }[] = [];
  for (let i = 0; i < n; i++) { const [a, b, c, d] = [-1, 0, 1, 2].map((k) => p[(i + k + n) % n]); for (let j = 0; j < per; j++) { const t = j / per, t2 = t * t, t3 = t2 * t; const f = (u: 0 | 1) => 0.5 * (2 * b[u] + (c[u] - a[u]) * t + (2 * a[u] - 5 * b[u] + 4 * c[u] - d[u]) * t2 + (3 * b[u] - a[u] - 3 * c[u] + d[u]) * t3); out.push({ x: f(0), y: f(1) }); } }
  return out;
}
/** Evenly spaced points, so braking distances come out right. */
export const track = (() => { const raw = smooth(corners, 40); const L: number[] = [0]; for (let i = 1; i <= raw.length; i++) { const a = raw[i - 1], b = raw[i % raw.length]; L.push(L[i - 1] + Math.hypot(b.x - a.x, b.y - a.y)); } const total = L[raw.length], N = 460; const out: { x: number; y: number }[] = []; let k = 0; for (let i = 0; i < N; i++) { const d = (i / N) * total; while (L[k + 1] < d) k++; const f = (d - L[k]) / (L[k + 1] - L[k]); const a = raw[k], b = raw[(k + 1) % raw.length]; out.push({ x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f }); } return out; })();
