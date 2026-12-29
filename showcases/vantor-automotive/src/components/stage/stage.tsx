"use client";

import { lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import type { Build } from "@/data/cars";
import type { Stage as State } from "./state";

const Scene = lazy(() => import("./scene"));

type Props = {
  state: RefObject<State>; build: Build; wing: boolean; className?: string;
  /** Shown until the model is ready, and kept if WebGL is missing. */
  still: ReactNode;
  onReady?: () => void; onFail?: () => void; onProgress?: (n: number) => void; label: string;
  /** Called when even the light version of the scene draws fewer than about eight frames a second. */
  onSlow?: () => void; children?: ReactNode;
};

/** Hosts the 3D scene: checks WebGL, reports loading, stops drawing off screen, and lets people turn the car by dragging. */
export function Stage({ state, build, wing, className = "", still, onReady, onFail, onProgress, onSlow, label, children }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const last = useRef({ x: 0, t: 0 });
  const [mode, setMode] = useState<"wait" | "on" | "off">("wait");
  const [ready, setReady] = useState(false);
  const [lean, setLean] = useState(false);
  const [seen, setSeen] = useState(true);
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      let ok = false; try { ok = !!document.createElement("canvas").getContext("webgl2"); } catch { ok = false; }
      setLean(matchMedia("(pointer: coarse)").matches || (navigator.hardwareConcurrency || 8) <= 2); setMode(ok ? "on" : "off"); if (!ok) onFail?.();
    });
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { rootMargin: "80px" }); if (box.current) io.observe(box.current);
    return () => { cancelAnimationFrame(id); io.disconnect(); };
  }, [onFail]);
  const done = useCallback(() => { setReady(true); onReady?.(); }, [onReady]);
  // Below about 24 frames a second the scene gets lighter: fewer reflections, lower resolution
  const pace = useCallback((ms: number) => { if (lean ? ms > 120 : ms > 400) onSlow?.(); if (!lean && ms > 42) setLean(true); }, [lean, onSlow]);
  const fail = useCallback(() => { setMode("off"); onFail?.(); }, [onFail]);
  const grab = (e: React.PointerEvent) => { const d = state.current?.drag; if (!d?.on) return; d.held = true; d.v = 0; last.current = { x: e.clientX, t: e.timeStamp }; e.currentTarget.setPointerCapture(e.pointerId); };
  const move = (e: React.PointerEvent) => { const d = state.current?.drag; if (!d?.held) return; const dx = (e.clientX - last.current.x) * 0.0062; d.x += dx; d.v = (dx * 1000) / Math.max(8, e.timeStamp - last.current.t); last.current = { x: e.clientX, t: e.timeStamp }; };
  const drop = () => { const d = state.current?.drag; if (d) d.held = false; };
  const keys = (e: React.KeyboardEvent) => { const d = state.current?.drag; if (!d?.on || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return; e.preventDefault(); d.v = e.key === "ArrowLeft" ? -1.6 : 1.6; };
  return (
    <div ref={box} className={`relative overflow-hidden bg-black ${className}`}>
      <div className={`absolute inset-0 transition-opacity duration-1000 ${ready && mode === "on" ? "opacity-0" : "opacity-100"}`}>{still}</div>
      {mode === "on" && <div role="img" tabIndex={0} aria-label={label} onPointerDown={grab} onPointerMove={move} onPointerUp={drop} onPointerCancel={drop} onKeyDown={keys} className={`absolute inset-0 touch-pan-y outline-offset-[-6px] transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}><Suspense fallback={null}><Scene state={state} build={build} wing={wing} lean={lean} running={seen} onProgress={onProgress} onReady={done} onError={fail} onPace={ready ? pace : undefined} /></Suspense></div>}
      {children}
    </div>
  );
}
