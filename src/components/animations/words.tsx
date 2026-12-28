/** Staggered headline. Screen readers get the plain sentence. */
export function Words({ text, start = 0, className }: { text: string; start?: number; className?: string }) {
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="words">
        {text.split(" ").map((w, i) => (
          <span key={i}><span style={{ "--i": start + i } as React.CSSProperties}>{w}</span>{" "}</span>
        )).reduce<React.ReactNode[]>((a, n, i) => (i ? [...a, " ", n] : [n]), [])}
      </span>
    </span>
  );
}
