import { Photo } from "@showcases/shared/photo";
import { photos } from "@/data/photos";
import type { Work } from "@/data/work";

/** Six weather signs for the festival. Pure shapes, so they can move and be repainted. */
export function WeatherArt({ className = "" }: { className?: string }) {
  const tile = (x: number, y: number, bg: string) => <rect x={x * 200} y={y * 200} width="201" height="201" fill={bg} />;
  return (
    <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label="Six bold weather symbols: sun, rain, wind, lightning, moon and snow">
      {tile(0, 0, "#ffc81f")}{tile(1, 0, "#2f5bff")}{tile(2, 0, "#f3f0ea")}{tile(0, 1, "#0c0a12")}{tile(1, 1, "#ff5cab")}{tile(2, 1, "#ffc81f")}{tile(0, 2, "#ff5a1f")}{tile(1, 2, "#b9ff2c")}{tile(2, 2, "#2f5bff")}
      <g transform="translate(100 100)"><g style={{ animation: "turn 14s linear infinite" }}>{Array.from({ length: 12 }, (_, i) => <path key={i} d="M-9-56 0-88 9-56Z" transform={`rotate(${i * 30})`} fill="#ff5a1f" />)}</g><circle r="46" fill="#ff5a1f" /></g>
      <g><path d="M240 96a34 34 0 0 1 8-66 44 44 0 0 1 82 4 32 32 0 0 1 28 62Z" fill="#f3f0ea" /><g stroke="#f3f0ea" strokeWidth="11" strokeLinecap="round" strokeDasharray="22 30">{[250, 280, 310, 340].map((x, i) => <path key={x} d={`M${x} 118 ${x - 20} 188`} style={{ animation: `wriggle ${1.6 + i * 0.3}s linear infinite reverse` }} />)}</g></g>
      <g fill="none" stroke="#6d2bff" strokeWidth="17" strokeLinecap="round" strokeDasharray="150 30">{[50, 100, 150].map((y, i) => <path key={y} d={`M416 ${y}q24-34 48 0t48 0 48 0 34-4`} style={{ animation: `wriggle ${3 + i}s linear infinite` }} />)}</g>
      <path d="M120 216 48 316h46l-20 74 82-108h-48l26-66Z" fill="#ffc81f" style={{ animation: "sway 1.1s steps(2) infinite", transformOrigin: "100px 300px" }} />
      <g transform="translate(300 300)"><circle r="68" fill="#0c0a12" /><circle cx="-26" cy="-14" r="58" fill="#ff5cab" /></g>
      <g transform="translate(500 300)"><g stroke="#0c0a12" strokeWidth="14" strokeLinecap="round" style={{ animation: "turn 20s linear infinite reverse" }}>{[0, 60, 120].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0-70V70M-20-54 0-36 20-54M-20 54 0 36 20 54" fill="none" /></g>)}</g></g>
      <g transform="translate(100 512)"><path d="M-74 8a74 74 0 0 1 148 0Z" fill="#0c0a12" /><path d="M0 4v44a14 14 0 0 1-28 0" fill="none" stroke="#0c0a12" strokeWidth="10" strokeLinecap="round" /></g>
      <g fill="#0c0a12">{Array.from({ length: 9 }, (_, i) => <path key={i} d="M0-22c13 18 17 26 17 34a17 17 0 0 1-34 0c0-8 4-16 17-34Z" transform={`translate(${240 + (i % 3) * 60} ${440 + Math.floor(i / 3) * 60})`} />)}</g>
      <g transform="translate(500 500)"><circle r="70" fill="#f3f0ea" /><circle cx="-22" cy="-12" r="8" fill="#0c0a12" /><circle cx="22" cy="-12" r="8" fill="#0c0a12" /><path d="M-28 32q28-28 56 0" fill="none" stroke="#0c0a12" strokeWidth="9" strokeLinecap="round" /></g>
    </svg>
  );
}

/** One line that never lifts. Pieces are painted in order with a gap around each, so it passes over and under itself. */
export function tangle(loops: number, step: (t: number) => [number, number], n = 420) {
  const p: string[] = []; const at = (i: number) => step((i / n) * loops);
  for (let i = 0; i < n; i += 3) p.push(`M${[0, 1, 2, 3].map((k) => at(Math.min(n, i + k)).map((v) => v.toFixed(1)).join(" ")).join("L")}`);
  return p;
}
export function TangleArt({ className = "" }: { className?: string }) {
  const face = tangle(17.5, (t) => { const a = -2.55 + (t / 17.5) * 5.1 - Math.PI / 2; const c = t * 6.283; const R = 176 + 14 * Math.sin(t * 1.3), r = 62 + 20 * Math.sin(t * 2.1); return [300 + Math.cos(a) * R + Math.cos(c + a) * r, 268 + Math.sin(a) * R * 1.06 + Math.sin(c + a) * r]; }, 720);
  return (
    <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label="A face whose hair is one long violet line curling over and under itself">
      <rect width="600" height="600" fill="#b9ff2c" />
      <path d="M232 600V452q-52-46-52-148 0-128 120-128t120 128q0 102-52 148v148Z" fill="#ff5cab" />
      <path d="M252 300q18-16 36 0M314 300q18-16 36 0M300 312v44h-16M270 396q30 22 60 0" fill="none" stroke="#160a33" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      {face.map((d, i) => <g key={i} fill="none"><path d={d} stroke="#b9ff2c" strokeWidth="30" strokeLinecap="butt" /><path d={d} stroke="#6d2bff" strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" /></g>)}
    </svg>
  );
}

export function ProjectArt({ work, sizes = "(min-width: 768px) 40vw, 90vw", className = "", priority }: { work: Work; sizes?: string; className?: string; priority?: boolean }) {
  const c = `block size-full object-cover ${className}`;
  if (work.photo) return <Photo photo={photos[work.photo]} alt={work.alt} sizes={sizes} className={c} priority={priority} />;
  return work.slug === "tangle" ? <TangleArt className={c} /> : <WeatherArt className={c} />;
}
