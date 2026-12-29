/** One arch as the dentist draws it. Position along the curve, size and name for each of sixteen teeth. */
const names = ["wisdom tooth", "second molar", "first molar", "second premolar", "first premolar", "canine", "lateral incisor", "central incisor"];
const sizes = [[30, 27], [34, 30], [36, 32], [25, 29], [24, 28], [23, 26], [20, 21], [25, 20]];

export type Tooth = { id: string; name: string; x: number; y: number; r: number; w: number; h: number; kind: "molar" | "premolar" | "front"; side: "left" | "right"; jaw: "upper" | "lower" };

function arch(jaw: "upper" | "lower"): Tooth[] {
  const a = 122, b = 158;                                      // ellipse radii
  const pts: { x: number; y: number; t: number; s: number }[] = [];
  let s = 0;
  for (let i = 0; i <= 2000; i++) {
    const t = Math.PI * (i / 2000);
    const x = -a * Math.cos(t), y = -b * Math.sin(t);
    if (i) s += Math.hypot(x - pts[i - 1].x, y - pts[i - 1].y);
    pts.push({ x, y, t, s });
  }
  const order = [...names.map((n, i) => ({ n, i, side: "right" as const })), ...names.map((n, i) => ({ n, i, side: "left" as const })).reverse()];
  const k = jaw === "lower" ? 0.93 : 1;
  const total = order.reduce((v, o) => v + sizes[o.i][0] * k + 2.4, 0);
  let at = (s - total) / 2;
  return order.map((o) => {
    const w = sizes[o.i][0] * k, h = sizes[o.i][1] * k;
    const mid = at + w / 2 + 1.2;
    at += w + 2.4;
    const p = pts.find((q) => q.s >= mid) ?? pts[2000];
    const ang = Math.atan2(-b * Math.cos(p.t), a * Math.sin(p.t));
    const num = 8 - o.i;
    const quad = jaw === "upper" ? (o.side === "right" ? 1 : 2) : o.side === "right" ? 4 : 3;
    const flip = jaw === "lower" ? -1 : 1;
    return { id: `${quad}${num}`, name: `${jaw} ${o.side} ${o.n}`, x: Math.round(p.x * 100) / 100, y: Math.round(p.y * flip * 100) / 100, r: Math.round(((ang * 180) / Math.PI) * flip * 100) / 100, w: Math.round(w * 10) / 10, h: Math.round(h * 10) / 10, kind: o.i < 3 ? "molar" : o.i < 5 ? "premolar" : "front", side: o.side, jaw };
  });
}
export const upper = arch("upper");
export const lower = arch("lower");

export const feelings = [
  { id: "sharp", label: "Sharp with cold or sweet", visit: "fillings", length: "30 to 60 minutes", say: "Sensitivity like this is often looked at with an examination and, if needed, a small repair." },
  { id: "throb", label: "A constant ache", visit: "urgent", length: "Same day if possible", say: "Ongoing pain should be seen soon. Call us and we will try to find a time today." },
  { id: "bleed", label: "Gums bleed or feel sore", visit: "check-ups", length: "45 minutes", say: "Gum trouble usually starts with an examination and a careful cleaning." },
  { id: "chip", label: "Chipped, cracked or loose", visit: "fillings", length: "30 to 60 minutes", say: "We will check what is damaged first, then talk through ways to rebuild it." },
  { id: "gap", label: "A missing tooth", visit: "implants", length: "60 minutes", say: "A planning visit compares an implant, a bridge and a denture, including doing nothing." },
  { id: "look", label: "Nothing hurts, I do not like how it looks", visit: "whitening-and-veneers", length: "40 minutes", say: "A cosmetic consultation starts with what you would like to keep." },
] as const;
