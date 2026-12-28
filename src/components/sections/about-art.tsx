import { emblemPaths } from "@/components/ui/logo";

/** Oversized crop of the emblem: the brand curve as a backdrop. */
export function AboutArt() {
  return (
    <svg aria-hidden viewBox="40 40 680 725" className="pointer-events-none absolute top-1/2 -right-[22rem] -z-10 h-[78rem] -translate-y-1/2 opacity-30 md:-right-72 md:opacity-100">
      <defs>
        <linearGradient id="aa1" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#d2f5c6" /><stop offset="1" stopColor="#9bea82" /></linearGradient>
        <linearGradient id="aa2" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#5b9df0" /><stop offset="1" stopColor="#cfe5ff" /></linearGradient>
      </defs>
      <path d={emblemPaths.leaf} fill="url(#aa1)" /><path d={emblemPaths.wave} fill="url(#aa2)" />
    </svg>
  );
}
