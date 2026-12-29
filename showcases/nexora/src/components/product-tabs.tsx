"use client";

import Link from "next/link";
import { useId, useState, type KeyboardEvent } from "react";
import { products } from "@/data/content";
import { GridView, LensView, RelayView } from "./product-views";

const views = { relay: RelayView, lens: LensView, grid: GridView };

export function ProductTabs() {
  const [i, setI] = useState(0);
  const id = useId();
  const p = products[i];
  const View = views[p.id];
  const keys = (e: KeyboardEvent) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = (i + d + products.length) % products.length; setI(n); document.getElementById(`${id}${n}`)?.focus(); };
  return (
    <div className="mt-14 grid gap-6 lg:grid-cols-[0.72fr_1.5fr] lg:gap-14">
      <div className="min-w-0"><div role="tablist" aria-label="Products" aria-orientation="vertical" onKeyDown={keys} className="grid">
        {products.map((x, n) => (
          <button key={x.id} id={`${id}${n}`} type="button" role="tab" aria-selected={n === i} aria-controls={`${id}p`} tabIndex={n === i ? 0 : -1} onClick={() => setI(n)} className="group border-t border-line py-6 text-left last:border-b">
            <span className={`block font-display text-[clamp(2rem,3.4vw,3.2rem)] leading-none font-semibold tracking-[-0.04em] transition-colors duration-300 ${n === i ? "text-ice" : "text-[#5a6cab] group-hover:text-fog"}`}>{x.name}</span>
            <span className={`mt-2.5 block ${n === i ? "text-fog" : "text-[#7383b8]"}`}>{x.line}</span>
          </button>
        ))}
      </div><Link href="/products/" className="mt-7 inline-flex min-h-11 items-center text-cyan underline-offset-4 hover:underline">All about the products</Link></div>
      <div id={`${id}p`} role="tabpanel" aria-labelledby={`${id}${i}`} className="panel min-h-[440px] min-w-0 p-4 sm:p-6"><div key={p.id} className="enter h-full"><View /></div></div>
    </div>
  );
}
