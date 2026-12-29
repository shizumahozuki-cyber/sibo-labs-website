/** The mark is one square, one circle and one quarter. Hovering lets them swap places. */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={`mark ${className}`} aria-hidden="true">
      <rect className="mark-a" x="0" y="0" width="32" height="64" fill="#b9ff2c" />
      <path className="mark-b" d="M32 0a20 20 0 0 1 0 40Z" transform="translate(0 0) scale(1)" fill="#ff5cab" />
      <circle className="mark-c" cx="16" cy="20" r="8" fill="#0c0a12" />
    </svg>
  );
}
export function Wordmark({ className = "" }: { className?: string }) {
  return <span className={`inline-flex items-center gap-2.5 ${className}`}><Mark className="size-9" /><span className="font-display text-[1.35rem] leading-[0.86] tracking-[-0.04em]">Playform<br />Studio</span></span>;
}
