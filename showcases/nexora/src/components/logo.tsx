/** Two offset squares sharing a corner: the core seen from above, one quarter turned. */
export function Mark({ className }: { className?: string }) {
  return <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none"><path d="M16 2.5L29.5 16 16 29.5 2.5 16Z" stroke="#4fe3ff" strokeWidth="2.4" strokeLinejoin="round" /><path d="M10 10h12v12H10Z" fill="#2f6bff" /><path d="M22 10v12H10" stroke="#eaf1ff" strokeWidth="2.2" /></svg>;
}
export function Logo() { return <span className="flex items-center gap-3 font-display text-[1.4rem] leading-none font-semibold tracking-[-0.03em]"><Mark className="size-8" />Nexora</span>; }
