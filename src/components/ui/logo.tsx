/**
 * TEMPORARY LOGO. Traced from the Sibo Labs design reference because no logo file
 * was supplied. To install the official artwork, add the SVGs to /public/logos and
 * replace the markup of <Emblem /> and <Logo /> below. Nothing else needs to change.
 * The favicon lives in src/app/icon.svg.
 */
import { useId } from "react";
import { cn } from "@/lib/utils";

export const emblemPaths = {
  leaf: "M700 62 450 72C300 85 205 160 175 260 150 345 165 420 230 470c35 27 70 40 115 38 55-8 95-33 120-58l-65-25c-30-10-55-13-80 10-10 5-20 0-18-35 6-60 28-100 73-130l225-30c60-50 95-110 100-178Z",
  leafFold: "M700 62C560 100 440 170 375 270l225-30c60-50 95-110 100-178Z",
  wave: "M355 370c10-45 45-65 95-67 150 2 250 97 252 207 0 130-102 235-262 235H95c-20-15-35-45-33-80 13-75 88-120 188-122l95 19c-25 13-45 38-65 78 120 10 270-40 275-140 0-70-95-105-200-130Z",
  waveFold: "M95 745c-20-15-35-45-33-80 13-75 88-120 188-122l95 19c-45 23-75 88-165 183Z",
};

export function Emblem({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="40 40 680 725" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}a`} x1="0" y1="1" x2="1" y2="0"><stop stopColor="#1fae4b" /><stop offset=".45" stopColor="#4fd940" /><stop offset="1" stopColor="#a2f35c" /></linearGradient>
        <linearGradient id={`${id}b`} x1="0" y1="1" x2="1" y2="0"><stop stopColor="#1257d8" /><stop offset="1" stopColor="#42a5ff" /></linearGradient>
      </defs>
      <path d={emblemPaths.leaf} fill={`url(#${id}a)`} />
      <path d={emblemPaths.leafFold} fill="#2cc452" />
      <path d={emblemPaths.wave} fill={`url(#${id}b)`} />
      <path d={emblemPaths.waveFold} fill="#1b95f5" />
    </svg>
  );
}

export function Logo({ className, tagline }: { className?: string; tagline?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Emblem className="h-9 w-auto shrink-0" />
      <span className="grid leading-none">
        <span className="text-[1.1875rem] tracking-[-0.01em] whitespace-nowrap"><strong className="font-extrabold">SIBO</strong> <span className="font-medium">LABS</span></span>
        {tagline && <span className="mt-1.5 text-[0.8125rem] font-medium opacity-80">{tagline}</span>}
      </span>
    </span>
  );
}
