"use client";

import { useState } from "react";

/** Letters on a small grid. Each character of a row is one toy part (see Part). */
const font: Record<string, string[]> = {
  A: ["1#2", "#s#", "#.#"], B: ["##2", "#s#", "##3"], C: ["1##", "#..", "4##"], D: ["##2", "#.#", "##3"], E: ["###", "#s.", "###"], F: ["###", "#s.", "#.."], G: ["1##", "#.s", "4#3"], H: ["#.#", "#s#", "#.#"], I: ["s", "#", "#"], J: ["..s", "..#", "4#3"], K: ["#.4", "#s.", "#.1"], L: ["#..", "#..", "##s"], M: ["1#s#2", "#.#.#", "#.#.#"],
  N: ["##2", "#.#", "#.#"], O: ["1#2", "#.#", "4#3"], P: ["##2", "#s3", "#.."], Q: ["1#2", "#.#", "4#s"], R: ["##2", "#s3", "#.#"], S: ["1##", "4s2", "##3"], T: ["###", ".s.", ".#."], U: ["#.#", "#.#", "4#3"], V: ["#.#", "#.#", "8#7"], W: ["#.#.#", "#.#.#", "4#s#3"], X: ["#.#", ".s.", "#.#"], Y: ["#.#", "4#3", ".s."], Z: ["##3", ".s.", "1##"],
};
const tone = ["#ff4a26", "#ffc81f", "#ffffff", "#ff8fc4", "#b9ff2c"];

function Part({ k, x, y, c }: { k: string; x: number; y: number; c: string }) {
  const S = 40, d: Record<string, string> = { "#": `M0 0H${S}V${S}H0Z`, "1": `M${S} 0V${S}H0A${S} ${S} 0 0 1 ${S} 0Z`, "2": `M0 0A${S} ${S} 0 0 1 ${S} ${S}H0Z`, "3": `M0 0H${S}A${S} ${S} 0 0 1 0 ${S}Z`, "4": `M0 0H${S}V${S}A${S} ${S} 0 0 1 0 0Z`, "7": `M0 0H${S}L0 ${S}Z`, "8": `M0 0H${S}V${S}Z` };
  if (k === "s") return <g className="part" transform={`translate(${x} ${y})`}><g className="part-in"><circle cx="20" cy="20" r="20" fill="#ffc81f" /><path d="M8 20h24M20 8v24" stroke="#0c0a12" strokeWidth="6" strokeLinecap="round" /></g></g>;
  return d[k] ? <g className="part" transform={`translate(${x} ${y})`}><path className="part-in" d={d[k]} fill={c} /></g> : null;
}

/** Places the parts of one word next to each other. */
function lay(word: string) {
  const parts: { k: string; x: number; y: number; c: string }[] = []; let x = 0;
  [...word].forEach((ch, n) => { const rows = font[ch], from = x; rows.forEach((r, y) => [...r].forEach((k, i) => parts.push({ k, x: from + i * 40, y: y * 40, c: tone[(n + (ch.charCodeAt(0) % 3)) % 5] }))); x += rows[0].length * 40 + 12; });
  return { parts, width: x - 12 };
}

/** Type a word, get it back as a pile of wooden parts. */
export function OddToy() {
  const [text, setText] = useState("Odd job");
  const words = (text.toUpperCase().replace(/[^A-Z ]/g, "").trim() || "HI").split(/\s+/);
  const lines = words.map(lay), widest = Math.max(...lines.map((l) => l.width));
  return (
    <div className="grid gap-9">
      <svg viewBox={`-4 -4 ${widest + 8} ${lines.length * 138 - 10}`} className="toolbox max-h-[56vh] w-full" role="img" aria-label={`The word ${words.join(" ")} built from toy parts`} preserveAspectRatio="xMinYMid meet">{lines.map(({ parts }, l) => <g key={l} transform={`translate(0 ${l * 138})`}>{parts.map((p, i) => <Part key={`${text}${i}`} {...p} />)}</g>)}</svg>
      <div className="flex flex-wrap items-end gap-x-8 gap-y-4"><div className="min-w-0 flex-1 basis-72"><label htmlFor="word" className="block text-lg font-bold">Build a word</label><input id="word" value={text} maxLength={16} autoComplete="off" spellCheck={false} onChange={(e) => setText(e.target.value)} className="mt-2 w-full rounded-2xl bg-white px-5 py-3.5 text-2xl font-bold text-ink outline-offset-4 focus-visible:outline-sun" /></div><p className="max-w-[34ch] pb-2">Letters A to Z, two or three short words. Hover the parts: the screws turn.</p></div>
    </div>
  );
}
