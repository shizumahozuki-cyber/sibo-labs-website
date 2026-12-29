import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@showcases/shared/photo";
import { Unveil } from "@/components/unveil";
import { photos } from "@/data/photos";

export const metadata: Metadata = { title: "The resort", description: "The story and the layout of Maison Soléne." };

const places = [
  { name: "The terrace", x: 58, y: 30, text: "The infinity pool, the daybeds and the best seat for sunset." },
  { name: "The bathhouse", x: 30, y: 46, text: "Three vaulted rooms cut into the slope, warm all year." },
  { name: "The gardens", x: 44, y: 64, text: "Date palms, oranges, lemons and the outdoor showers." },
  { name: "The pier", x: 80, y: 74, text: "Where you arrive, usually with wet shoes and a drink in hand." },
  { name: "The lower cove", x: 17, y: 78, text: "Forty-two steps down. Bring nothing, everything is there." },
];

export default function Resort() {
  return (
    <>
      <section className="wrap pt-16 pb-20 text-center md:pt-24">
        <h1 className="d-page mx-auto max-w-[13ch] text-champagne">She came for a weekend.</h1>
        <p className="i-lg mx-auto mt-8 max-w-[40ch] text-sand">The story of a house that became a small resort, and then had the good sense to stop.</p>
      </section>
      <Photo priority photo={photos.dawn} alt="Infinity pool and villa at dawn under a pale sky" className="aspect-[4/5] w-full object-cover object-[76%_50%] sm:aspect-[16/9] lg:aspect-[21/9]" />
      <section className="wrap grid gap-x-20 gap-y-14 py-24 md:grid-cols-[1fr_1.3fr] md:py-40">
        <h2 className="d-xl max-w-[11ch]">Thirty-one years, one cape</h2>
        <div className="grid gap-7">
          <p className="i-lg text-sand">In the spring of 1974 Soléne Marchand rented a fisherman&rsquo;s hut for three nights. On the second morning she asked who owned the hill.</p>
          <p className="text-shade">She built the first house with two masons and a mule. Friends came, then friends of friends. When people began to offer money she added a second house, and a rule that has not changed since: no roof may be visible from any other roof.</p>
          <p className="text-shade">Today there are twenty-eight keys on the board behind the desk. The desk is her kitchen table. We still meet every guest at the pier.</p>
        </div>
      </section>

      <section className="bg-ember py-24 md:py-36" aria-labelledby="map">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div className="relative aspect-[5/4] w-full">
            <svg viewBox="0 0 500 400" className="absolute inset-0 size-full" aria-hidden="true">
              {Array.from({ length: 9 }, (_, i) => <path key={i} d="M70 250C60 170 130 90 230 78S420 90 440 180 390 330 290 344 90 330 70 250Z" fill={i === 8 ? "#221a11" : "none"} stroke="#c79f5c" strokeOpacity={0.1 + i * 0.05} transform={`translate(${255 * (i * 0.0)} 0) scale(${1.16 - i * 0.02})`} style={{ transformOrigin: "255px 210px" }} />)}
              {Array.from({ length: 6 }, (_, i) => <path key={i} d="M110 240C104 180 160 116 236 108S390 118 402 184 360 300 284 310 116 300 110 240Z" fill="none" stroke="#e9d5ad" strokeOpacity=".34" style={{ transform: `scale(${1 - i * 0.15})`, transformOrigin: "250px 200px" }} />)}
              <path d="M400 296C356 280 330 250 290 236S214 204 160 186 118 250 92 304" fill="none" stroke="#e9d5ad" strokeDasharray="2 7" strokeLinecap="round" strokeWidth="2" />
            </svg>
            {places.map((p) => <span key={p.name} className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 text-center text-[0.95rem] whitespace-nowrap text-ivory sm:text-[1.0625rem]" style={{ left: `${p.x}%`, top: `${p.y}%` }}><span className="size-2.5 rounded-full bg-champagne shadow-[0_0_0_6px_rgb(233_213_173/0.18)]" />{p.name}</span>)}
          </div>
          <div>
            <h2 id="map" className="d-xl">The cape on foot</h2>
            <p className="mt-5 max-w-[42ch] text-shade">End to end is eleven minutes, or an hour if you stop where you should.</p>
            <dl className="mt-9">{places.map((p) => <div key={p.name} className="border-t border-gold/25 py-4"><dt className="text-champagne">{p.name}</dt><dd className="text-shade">{p.text}</dd></div>)}</dl>
          </div>
        </div>
      </section>

      <section className="wrap grid items-center gap-14 py-24 md:grid-cols-2 md:py-40">
        <Unveil><Photo photo={photos.spa} alt="Vaulted stone bathhouse with a round pool, candles and a palm framed in an arch" sizes="(min-width: 768px) 46vw, 100vw" className="aspect-[4/5] w-full rounded-t-full object-cover" /></Unveil>
        <div><h2 className="d-xl max-w-[12ch]">Built from what was already here</h2><p className="mt-6 max-w-[46ch] text-shade">Walls are the stone we dug out for the cellars. Water is caught in winter and used three times. The lights along the paths are lit by hand, because it takes twenty minutes and everyone who does it asks to keep doing it.</p><Link href="/accommodations/" className="btn mt-10">See the villas</Link></div>
      </section>
    </>
  );
}
