"use client";

import { useState } from "react";

const flavours = [
  { name: "Mango", c: "#ffb01f", a: "Loud", b: "Sunrise" }, { name: "Beetroot", c: "#c4124f", a: "Rude", b: "Valentine" }, { name: "Lime", c: "#b9ff2c", a: "Sour", b: "Accident" },
  { name: "Coconut", c: "#fff3d6", a: "Polite", b: "Holiday" }, { name: "Blackcurrant", c: "#4d1aa8", a: "Moody", b: "Evening" }, { name: "Blood orange", c: "#ff5a1f", a: "Dramatic", b: "Apology" },
];
const bites = [[262, 84], [128, 96], [214, 62], [246, 176], [140, 186], [196, 150], [236, 262], [150, 270], [196, 236]];

/** Mix two flavours, read the name, eat it. */
export function PopToy() {
  const [top, setTop] = useState(0), [low, setLow] = useState(4), [eaten, setEaten] = useState(0);
  const bite = () => setEaten((n) => (n >= 4 ? 0 : n + 1));
  const cut = bites.slice(0, [0, 1, 3, 6, 9][eaten]);
  const row = (label: string, now: number, set: (n: number) => void) => (
    <fieldset className="mt-6"><legend className="text-lg font-bold">{label}</legend><div className="mt-2 flex flex-wrap gap-2.5">{flavours.map((f, i) => <button key={f.name} type="button" aria-pressed={now === i} onClick={() => { set(i); setEaten(0); }} className="size-14 rounded-full border-[5px] transition-transform duration-300 [transition-timing-function:var(--ease-pop)] hover:scale-110 aria-pressed:scale-115" style={{ background: f.c, borderColor: now === i ? "#200512" : f.name === "Coconut" ? "#e2cf9f" : "transparent" }}><span className="sr-only">{f.name}</span></button>)}</div></fieldset>
  );
  return (
    <div className="grid items-center gap-10 md:grid-cols-2">
      <button type="button" onClick={bite} aria-label={eaten >= 4 ? "Get another ice pop" : "Take a bite"} className="mx-auto block w-full max-w-[430px] focus-visible:outline-ink">
        <svg viewBox="0 0 390 480" className="w-full" aria-hidden="true">
          <defs><mask id="eaten"><rect width="390" height="480" fill="#fff" />{cut.map(([x, y], i) => <g key={i} fill="#000"><circle cx={x} cy={y} r="46" /><circle cx={x - 34} cy={y + 26} r="22" /><circle cx={x + 34} cy={y + 24} r="22" /></g>)}</mask><clipPath id="pop"><path d="M95 140a100 100 0 0 1 200 0v150a26 26 0 0 1-26 26H121a26 26 0 0 1-26-26Z" /></clipPath></defs>
          <ellipse cx="195" cy="452" rx="104" ry="16" fill="#200512" opacity=".18" />
          <rect x="177" y="290" width="36" height="136" rx="8" fill="#e8c48c" /><path d="M125 452a70 40 0 0 1 140 0Z" fill="#e8c48c" />
          <g mask="url(#eaten)"><g clipPath="url(#pop)"><rect x="95" y="30" width="200" height="300" fill={flavours[low].c === "#fff3d6" ? "#ffe6ad" : flavours[low].c} style={{ transition: "fill .3s" }} /><path d="M80 30h230v150q-29 34-58 0t-58 0-58 0-56 0Z" fill={flavours[top].c === "#fff3d6" ? "#ffe6ad" : flavours[top].c} style={{ transition: "fill .3s" }} /><path d="M122 150v130M150 206v76" stroke="#fff" strokeWidth="13" strokeLinecap="round" opacity=".5" /></g></g>
        </svg>
      </button>
      <div>
        <h3 className="mid" aria-live="polite">{eaten >= 4 ? "Gone." : `${flavours[top].a} ${flavours[low].b}`}</h3>
        <p className="mt-3 text-xl">{eaten >= 4 ? "The foot stays. Press it into some ink." : `${flavours[top].name} over ${flavours[low].name.toLowerCase()}. Tap the pop to take a bite.`}</p>
        {row("Top", top, setTop)}{row("Bottom", low, setLow)}
        <button type="button" onClick={bite} className="btn btn-ink mt-8">{eaten >= 4 ? "Another one" : "Take a bite"}</button>
      </div>
    </div>
  );
}
