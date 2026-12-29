/** Rosette of twelve petals: the hours of a day at the resort. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => <path key={i} d="M32 32C28 23 28.4 12 32 3c3.6 9 4 20 0 29Z" transform={`rotate(${i * 30} 32 32)`} />)}
      <circle cx="32" cy="32" r="3.2" fill="currentColor" stroke="none" />
    </svg>
  );
}
