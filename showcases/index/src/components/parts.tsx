import { useId } from "react";
import { showcases, siteHref } from "@showcases/shared/sites";
import { collections } from "@/data/collections";

export const full = collections.map((c) => ({ ...c, ...(showcases.find((s) => s.slug === c.slug) ?? showcases[0]) }));
export const get = (slug: string) => full.find((c) => c.slug === slug) ?? full[0];
export const href = siteHref;

export function Arrow({ back, className = "" }: { back?: boolean; className?: string }) {
  return <svg viewBox="0 0 24 24" className={`size-5 shrink-0 ${back ? "rotate-180" : ""} ${className}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>;
}

/** Sibo Labs emblem and name, same artwork as the main site. */
export function Logo() {
  const id = useId();
  return (
    <span className="inline-flex items-center gap-3">
      <svg viewBox="40 40 680 725" className="h-9 w-auto shrink-0" aria-hidden="true">
        <defs><linearGradient id={`${id}a`} x1="0" y1="1" x2="1" y2="0"><stop stopColor="#1fae4b" /><stop offset=".45" stopColor="#4fd940" /><stop offset="1" stopColor="#a2f35c" /></linearGradient><linearGradient id={`${id}b`} x1="0" y1="1" x2="1" y2="0"><stop stopColor="#1257d8" /><stop offset="1" stopColor="#42a5ff" /></linearGradient></defs>
        <path fill={`url(#${id}a)`} d="M700 62 450 72C300 85 205 160 175 260 150 345 165 420 230 470c35 27 70 40 115 38 55-8 95-33 120-58l-65-25c-30-10-55-13-80 10-10 5-20 0-18-35 6-60 28-100 73-130l225-30c60-50 95-110 100-178Z" /><path fill="#2cc452" d="M700 62C560 100 440 170 375 270l225-30c60-50 95-110 100-178Z" />
        <path fill={`url(#${id}b)`} d="M355 370c10-45 45-65 95-67 150 2 250 97 252 207 0 130-102 235-262 235H95c-20-15-35-45-33-80 13-75 88-120 188-122l95 19c-25 13-45 38-65 78 120 10 270-40 275-140 0-70-95-105-200-130Z" /><path fill="#1b95f5" d="M95 745c-20-15-35-45-33-80 13-75 88-120 188-122l95 19c-45 23-75 88-165 183Z" />
      </svg>
      <span className="text-[1.1875rem] leading-none tracking-[-0.01em] whitespace-nowrap"><strong className="font-extrabold">SIBO</strong> <span className="font-medium">LABS</span></span>
    </span>
  );
}
