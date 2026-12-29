import type { Dentist } from "@/data/clinic";

/** Drawn portraits, so no real person is presented as a dentist who does not exist. */
export function Portrait({ look: l, name, className }: { look: Dentist["look"]; name: string; className?: string }) {
  const dark = `color-mix(in oklab, ${l.skin}, #3a1c10 22%)`;
  const curls = [[84, 78, 15], [94, 60, 16], [112, 50, 17], [132, 50, 17], [149, 61, 16], [158, 79, 15], [80, 96, 12], [161, 97, 12], [104, 68, 14], [122, 64, 15], [139, 69, 14]];
  return (
    <svg viewBox="0 0 240 260" className={className} role="img" aria-label={`Illustrated portrait of ${name}`}>
      <rect width="240" height="260" fill={l.bg} />
      {l.style === "bob" && <path d="M71 158C60 92 80 44 121 44s60 48 49 114c-7 9-20 8-24 0l-50 1c-5 8-18 8-25-1Z" fill={l.hair} />}
      {l.style === "bun" && <circle cx="121" cy="38" r="19" fill={l.hair} />}
      <path d="M103 146h35v46c-8 14-27 14-35 0Z" fill={dark} />
      <path d="M26 260c0-44 30-62 77-72l18 24 18-24c47 10 77 28 77 72Z" fill="#fff" />
      <path d="M103 188l18 46 18-46-5-5c-7 9-19 9-26 0Z" fill="#2f7de1" />
      <path d="M103 188l-13 21 13 9-6 11 24 31M139 188l13 21-13 9 6 11-24 31" fill="none" stroke="#c4d3e6" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="84" cy="113" r="9" fill={l.skin} /><circle cx="157" cy="113" r="9" fill={l.skin} />
      <path d="M84 104c0-31 14-46 36.5-46S157 73 157 104c0 34-13 57-36.5 57S84 138 84 104Z" fill={l.skin} />
      {l.beard && <path d="M84 110c2 38 15 53 36.5 53S155 148 157 110c-4 13-8 17-14 18-6-6-39-6-45 0-6-1-10-5-14-18Z" fill={l.hair} opacity=".92" />}
      <ellipse cx="98" cy="127" rx="7.5" ry="4.5" fill="#e9857f" opacity=".32" /><ellipse cx="143" cy="127" rx="7.5" ry="4.5" fill="#e9857f" opacity=".32" />
      <path d="M105 134h31c-1.5 10-7.5 14-15.5 14S106.5 144 105 134Z" fill="#fff" stroke={l.beard ? "#1d1310" : dark} strokeWidth="2" strokeLinejoin="round" />
      <path d="M120.5 112c-1.5 5-3.5 8-3 10 .4 1.8 5.6 1.8 6 0" fill="none" stroke={dark} strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="106" cy="107" rx="3.3" ry="4.2" fill="#1f1a1c" /><ellipse cx="135" cy="107" rx="3.3" ry="4.2" fill="#1f1a1c" />
      <path d="M98 96c4-3.5 10-3.5 14-1M129 95c4-2.5 10-2.5 14 1" fill="none" stroke={l.hair} strokeWidth="3" strokeLinecap="round" />
      {l.style === "bun" && <path d="M81 110c-6-40 12-60 40-60s46 20 39 60c-3-18-9-28-19-32-14 6-36 6-46-2-8 6-12 18-14 34Z" fill={l.hair} />}
      {l.style === "short" && <path d="M81 104c-7-36 10-58 42-58 30 0 44 22 37 58-3-9-5-17-11-23-18 5-40 4-55-6-7 7-11 17-13 29Z" fill={l.hair} />}
      {l.style === "curls" && <g fill={l.hair}>{curls.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g>}
      {l.style === "bob" && <path d="M82 106c-3-34 12-54 39-54s42 20 39 54c-3-14-8-22-16-27-18-1-34-5-45-13-9 8-14 22-17 40Z" fill={l.hair} />}
      {l.glasses && <g fill="none" stroke="#2b2e3a" strokeWidth="2.6"><circle cx="106" cy="107" r="11" /><circle cx="135" cy="107" r="11" /><path d="M117 105c2-1.5 5-1.5 7 0" /></g>}
    </svg>
  );
}
