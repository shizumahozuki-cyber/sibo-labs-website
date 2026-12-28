"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { Blocks, Check, Sparkles, Workflow } from "lucide-react";
import { products, productStatuses, type Product } from "@/data/products";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const glyphs = { flow: Workflow, os: Blocks, ai: Sparkles };

export function ProductGlyph({ product, className }: { product: Product; className?: string }) {
  const G = glyphs[product.glyph];
  return product.logo
    ? <Image src={product.logo} alt="" width={96} height={96} className={className} />
    : <span className={cn("grid place-items-center rounded-[28%] bg-linear-to-br from-electric to-[#1c5fd0] text-white", className)}><G className="h-1/2 w-1/2" strokeWidth={1.9} aria-hidden /></span>;
}

export function StatusRail({ status }: { status: Product["status"] }) {
  const at = productStatuses.indexOf(status);
  return (
    <div>
      <p className="text-[0.9375rem] text-haze">Status: <strong className="text-growth">{status}</strong></p>
      <ol aria-hidden className="mt-3 grid grid-cols-4 gap-2">
        {productStatuses.map((s, i) => <li key={s}><span className={cn("block h-1.5 rounded-full", i <= at ? "bg-growth" : "bg-white/14")} /><span className={cn("mt-2 hidden text-[0.8125rem] sm:block", i === at ? "font-bold text-white" : "text-haze")}>{s}</span></li>)}
      </ol>
    </div>
  );
}

export function Screens({ product }: { product: Product }) {
  const shot = product.screenshots[0];
  return (
    <div className="relative flex min-h-64 flex-col overflow-hidden rounded-2xl border border-white/12 bg-[linear-gradient(160deg,#17385f,#0b1b33)]">
      <div aria-hidden className="flex gap-1.5 border-b border-white/10 px-4 py-3">{[0, 1, 2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full bg-white/22" />)}</div>
      {shot ? <Image src={shot.src} alt={shot.alt} width={1200} height={750} sizes="(width < 64rem) 90vw, 560px" className="w-full" /> : (
        <div className="grid flex-1 place-items-center p-8 text-center">
          <div><ProductGlyph product={product} className="mx-auto h-20 w-20" /><p className="mt-5 text-[0.9375rem] text-haze">Screenshots will appear here once there is something real to show.</p></div>
        </div>
      )}
    </div>
  );
}

export function ProductShowcase() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  if (!products.length) return null;
  const p = products[i];
  const go = (n: number) => { const k = (n + products.length) % products.length; setI(k); tabs.current[k]?.focus(); };
  return (
    <div className="mt-12 grid gap-4 lg:grid-cols-[19rem_1fr] lg:gap-6">
      <div role="tablist" aria-label="Products" aria-orientation="vertical" className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto p-1 lg:flex-col"
        onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); go(i + 1); } if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); } }}>
        {products.map((q, k) => (
          <button key={q.slug} ref={(el) => { tabs.current[k] = el; }} role="tab" type="button" id={`tab-${q.slug}`} aria-controls="product-panel" aria-selected={k === i} tabIndex={k === i ? 0 : -1} onClick={() => setI(k)}
            className={cn("flex min-w-56 shrink-0 items-center gap-4 rounded-2xl p-4 text-left transition-colors duration-200", k === i ? "bg-white text-ink" : "text-white hover:bg-white/7")}>
            <ProductGlyph product={q} className="h-12 w-12 shrink-0" />
            <span className="grid leading-tight"><span className="text-lg font-bold">{q.name}</span><span className={cn("mt-1 text-sm", k === i ? "text-body" : "text-haze")}>{q.category}</span></span>
          </button>
        ))}
      </div>
      <div role="tabpanel" id="product-panel" aria-labelledby={`tab-${p.slug}`} className="rounded-3xl border border-white/12 bg-white/4 p-5 md:p-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={p.slug} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }} className="grid gap-8 md:grid-cols-2 md:gap-10">
            <div className="flex flex-col">
              <h3 className="display-3 font-extrabold">{p.name}</h3>
              <p className="mt-3 text-lg text-[#d5e1f2]">{p.description}</p>
              <ul className="mt-5 grid gap-2.5">{p.intent.map((t) => <li key={t} className="flex gap-3 text-haze"><Check size={19} className="mt-1 shrink-0 text-growth" aria-hidden />{t}</li>)}</ul>
              <div className="mt-8"><StatusRail status={p.status} /></div>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={`/products#${p.slug}`} small variant="ghost-dark">Learn more</ButtonLink>
                {p.website ? <a href={p.website} className="btn btn-primary btn-sm">Visit product site</a> : <ButtonLink href={`/contact?product=${p.slug}`} small>Join the waitlist</ButtonLink>}
              </div>
            </div>
            <Screens product={p} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
