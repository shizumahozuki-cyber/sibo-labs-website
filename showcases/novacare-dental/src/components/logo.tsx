/** A tooth whose root line doubles as a check mark. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" fill="none">
      <circle cx="20" cy="20" r="18.5" stroke="currentColor" strokeWidth="2.6" />
      <path d="M12 16.5c0-3.7 2.3-5.5 4.7-5.5 1.6 0 2.2.9 3.3.9s1.7-.9 3.3-.9c2.4 0 4.7 1.8 4.7 5.5 0 5-2.6 12.5-4.7 12.5-1.9 0-1.3-5.5-3.3-5.5S18.6 29 16.7 29C14.6 29 12 21.5 12 16.5Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  );
}
export function Logo() {
  return <span className="flex items-center gap-2.5"><Mark className="size-10 text-blue" /><span className="grid text-[1.2rem] leading-none font-bold tracking-[-0.02em]">Novacare{" "}<span className="mt-1 text-[0.9375rem] font-medium tracking-normal text-slate">Dental</span></span></span>;
}
