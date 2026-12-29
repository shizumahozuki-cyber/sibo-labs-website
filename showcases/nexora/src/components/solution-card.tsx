import Link from "next/link";
import type { Solution } from "@/data/content";
import { Glyph } from "./glyph";

export function SolutionCard({ s, wide }: { s: Solution; wide?: boolean }) {
  return (
    <Link href={`/solutions/#${s.id}`} className={`panel group flex h-full gap-6 p-6 transition-colors duration-300 hover:border-[#4567dd] sm:p-7 ${wide ? "flex-col sm:flex-row sm:items-end sm:justify-between" : "flex-col justify-between"}`}>
      <Glyph rows={s.glyph} className={wide ? "size-32 sm:order-2 sm:size-44" : "size-24"} />
      <span><span className="h-card block font-display font-semibold">{s.name}</span><span className="mt-2 block max-w-[34ch] text-fog">{s.line}</span></span>
    </Link>
  );
}
