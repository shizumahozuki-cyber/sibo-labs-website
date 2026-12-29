/** The plan symbol for a door: wall, leaf and swing. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
      <path d="M2 28.5h6M27 28.5h3" stroke="currentColor" strokeWidth="5" />
      <path d="M8.75 28V9.5" stroke="currentColor" strokeWidth="2.5" />
      <path d="M8.75 9.5A18.5 18.5 0 0 1 27 28" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}
