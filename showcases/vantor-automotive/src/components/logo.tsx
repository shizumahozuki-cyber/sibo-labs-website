/** Two blades that meet at the driver. */
export function Emblem({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 48 36" className={className} aria-hidden="true" fill="currentColor"><path d="M0 0h11.5L24 25.5 20 36 0 0Z" /><path d="M48 0H36.5L25.8 21.8 31.6 28.2 48 0Z" opacity=".62" /></svg>;
}
export function Wordmark({ className = "" }: { className?: string }) {
  return <span className={`inline-flex items-center gap-3 text-white ${className}`}><Emblem className="h-[1.15em] w-auto" /><span className="font-mark text-[1em] leading-none tracking-[0.18em]">VANTOR</span></span>;
}
