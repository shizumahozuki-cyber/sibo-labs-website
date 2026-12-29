/** Small dot-matrix picture. Lit dots brighten in a wave when the card is pointed at. */
export function Glyph({ rows, className = "" }: { rows: string; className?: string }) {
  const g = rows.split(" ");
  return (
    <svg viewBox="0 0 70 70" className={className} aria-hidden="true">
      {g.flatMap((r, y) => [...r].map((c, x) => <rect key={`${x}-${y}`} x={x * 10 + 1.2} y={y * 10 + 1.2} width="7.6" height="7.6" rx="1.8" className={c === "1" ? "fill-electric transition-[fill] duration-300 group-hover:fill-cyan" : "fill-[#131d42]"} style={{ transitionDelay: `${(x + y) * 32}ms` }} />))}
    </svg>
  );
}
