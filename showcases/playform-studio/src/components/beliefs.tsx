"use client";

import { useState } from "react";

const words = [
  { id: "bouncy", text: "bouncy,", say: "We throw every idea around the room for a week. If it still comes back, it is a good one.", color: "#b9ff2c" },
  { id: "loud", text: "loud,", say: "Not in volume. In how clearly you can hear it from the other side of the street.", color: "#ffc81f" },
  { id: "crooked", text: "a bit crooked", say: "Perfect things are easy to forget. We leave one thumbprint in, on purpose.", color: "#ff5cab" },
  { id: "unfinished", text: "never finished", say: "Your customers will do things to it that we did not plan. We design room for that.", color: "#ff5a1f" },
];

export function Beliefs() {
  const [on, setOn] = useState(0);
  const word = (i: number) => {
    const w = words[i];
    return (
      <button key={w.id} type="button" aria-pressed={on === i} onPointerEnter={(e) => { if (e.pointerType === "mouse") setOn(i); }} onFocus={() => setOn(i)} onClick={() => setOn(i)} className={`belief ${w.id} ${on === i ? "is-on" : ""} inline-block text-left`} style={{ "--c": w.color } as React.CSSProperties}>
        <span className="sr-only">{w.text}</span>
        <span aria-hidden="true">{w.text.split(" ").map((part, p) => <span key={p} className="inline-block whitespace-nowrap">{[...part].map((c, k) => <span key={k} className="ch inline-block" style={{ "--i": k + p * 4 } as React.CSSProperties}>{c}</span>)}{p < w.text.split(" ").length - 1 && <span>&nbsp;</span>}</span>)}</span>
      </button>
    );
  };
  return (
    <section className="overflow-hidden bg-violet py-24 text-white md:py-36" aria-labelledby="beliefs-title">
      <div className="wrap">
        <h2 id="beliefs-title" className="mega !leading-[0.98]">Good ideas are {word(0)} {word(1)} {word(2)} and {word(3)}</h2>
        <p key={on} aria-live="polite" className="slap brush mt-14 max-w-[26ch] text-[clamp(1.6rem,3vw,3rem)] leading-[1.12] md:ml-auto" style={{ color: words[on].color }}>{words[on].say}</p>
      </div>
    </section>
  );
}
