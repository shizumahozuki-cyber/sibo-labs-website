"use client";

import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import type { CoreState } from "./core-scene";

const Scene = lazy(() => import("./core-scene"));

function canRender() {
  try { const c = document.createElement("canvas"); return !!c.getContext("webgl2"); } catch { return false; }
}

/** Loads the 3D scene only in the browser, pauses it off screen, and keeps a drawn stand-in until it is ready. */
export function Core({ state, distance, spin, className = "", children }: { state: CoreState; distance?: number; spin?: boolean; className?: string; children?: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const live = useRef<CoreState>(state);
  const [mode, setMode] = useState<"wait" | "on" | "off">("wait");
  const [ready, setReady] = useState(false);
  const [seen, setSeen] = useState(true);
  const [calm, setCalm] = useState(false);
  useEffect(() => { live.current = state; }, [state]);
  useEffect(() => {
    const id = requestAnimationFrame(() => { setMode(canRender() ? "on" : "off"); setCalm(matchMedia("(prefers-reduced-motion: reduce)").matches); });
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { rootMargin: "120px" });
    if (box.current) io.observe(box.current);
    return () => { cancelAnimationFrame(id); io.disconnect(); };
  }, []);
  return (
    <div ref={box} className={`relative ${className}`}>
      <svg viewBox="-200 -200 400 400" className={`absolute inset-0 m-auto h-3/4 transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`} aria-hidden="true" fill="none" stroke="#2f6bff" strokeWidth="1.5">
        <path d="M0-104L92-52V54L0 108L-92 54V-52ZM0 2L92-52M0 2L-92-52M0 2V108" /><ellipse rx="176" ry="54" transform="rotate(-18)" stroke="#9a6bff" /><ellipse rx="160" ry="60" transform="rotate(28)" stroke="#4fe3ff" />
      </svg>
      {mode === "on" && <Suspense fallback={null}><div className={`absolute inset-0 cursor-grab transition-opacity duration-1000 active:cursor-grabbing ${ready ? "opacity-100" : "opacity-0"}`}><Scene state={live} distance={distance} spin={spin && !calm} running={seen} onReady={() => setReady(true)} /></div></Suspense>}
      {children}
    </div>
  );
}
