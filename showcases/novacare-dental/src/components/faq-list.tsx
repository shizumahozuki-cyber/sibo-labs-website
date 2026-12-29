import { Plus } from "lucide-react";

export function FaqList({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((x) => (
        <details key={x.q} className="group border-b border-line">
          <summary className="flex min-h-[68px] items-center justify-between gap-6 py-4 text-[1.15rem] font-semibold hover:text-blue-deep">{x.q}<Plus className="size-5 shrink-0 text-blue transition-transform duration-200 group-open:rotate-45" aria-hidden="true" /></summary>
          <p className="max-w-[64ch] pb-6 text-slate">{x.a}</p>
        </details>
      ))}
    </div>
  );
}
