"use client";

import { useEffect, useState } from "react";

let first = true;
const colors = ["#b9ff2c", "#ff5cab", "#6d2bff", "#ffc81f", "#ff5a1f"];

/** Five coloured doors that close over a page change. They stay out of the way on the first visit. */
export function Doors() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (first) { first = false; return; }
    const id = requestAnimationFrame(() => setShow(true)); const t = setTimeout(() => setShow(false), 1100);
    return () => { cancelAnimationFrame(id); clearTimeout(t); };
  }, []);
  if (!show) return null;
  return <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] flex">{colors.map((c, i) => <span key={c} className="door h-full flex-1" style={{ background: c, animationDelay: `${i * 60}ms`, transformOrigin: i % 2 ? "bottom" : "top" }} />)}</div>;
}
