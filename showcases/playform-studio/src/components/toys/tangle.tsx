"use client";

import { useEffect, useRef } from "react";

/** One line that never lifts. It curls around the path of the pointer and cannot be combed straight. */
export function TangleToy() {
  const ref = useRef<HTMLCanvasElement>(null);
  const act = useRef<{ comb(): void; wash(): void }>({ comb() {}, wash() {} });
  useEffect(() => {
    const cv = ref.current, g = cv?.getContext("2d"); if (!cv || !g) return;
    let W = 0, H = 0, id = 0, on = false, t = 0, a = 0, idle = 0, comb = -1; const c = { x: 0, y: 0 }, goal = { x: 0, y: 0 }; const pts: [number, number][] = []; let r = 30, used = false;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wash = () => { g.fillStyle = "#b9ff2c"; g.fillRect(0, 0, W, H); pts.length = 0; };
    const size = () => { const b = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = b.width; H = b.height; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); g.lineCap = "round"; g.lineJoin = "round"; wash(); c.x = goal.x = W * 0.1; c.y = goal.y = H * 0.5; };
    const add = () => {
      const px = c.x, py = c.y; c.x += (goal.x - c.x) * 0.045; c.y += (goal.y - c.y) * 0.045; const v = Math.hypot(c.x - px, c.y - py);
      const big = Math.min(W, 1100) * 0.055; r += (big * (0.65 + Math.min(1.1, v * 0.14)) * (0.8 + 0.35 * Math.sin(t * 0.9)) - r) * 0.06; a += 0.17; pts.push([c.x + Math.cos(a) * r, c.y + Math.sin(a) * r * 0.95]); if (pts.length > 5) pts.shift();
      if (pts.length < 5) return; const w = Math.max(9, Math.min(19, W * 0.0145));
      const line = (from: number) => { g.beginPath(); g.moveTo(...pts[from]); for (let i = from + 1; i < pts.length; i++) g.lineTo(...pts[i]); };
      g.lineCap = "butt"; g.strokeStyle = "#b9ff2c"; g.lineWidth = w * 1.62; g.beginPath(); g.moveTo(...pts[2]); g.lineTo(...pts[3]); g.stroke(); g.lineCap = "round"; g.strokeStyle = "#6d2bff"; g.lineWidth = w; line(0); g.stroke();
    };
    const tick = () => {
      t += 0.016; if (comb >= 0) { comb += 0.0105; goal.x = W * (0.02 + comb * 0.96); goal.y = H * 0.5 + Math.sin(comb * 40) * H * 0.2; if (comb >= 1) comb = -1; } else if (!used || idle++ > 150) { goal.x = W * (0.5 + 0.41 * Math.sin(t * 0.5 - 1.4)); goal.y = H * (0.5 + 0.33 * Math.sin(t * 0.83)); }
      add(); if (on) id = requestAnimationFrame(tick);
    };
    size(); if (calm) for (let i = 0; i < 1500; i++) { on = false; tick(); }
    const move = (e: PointerEvent) => { const b = cv.getBoundingClientRect(); goal.x = e.clientX - b.left; goal.y = e.clientY - b.top; used = true; idle = 0; if (calm) for (let i = 0; i < 6; i++) add(); };
    act.current = { comb: () => { comb = 0; if (calm) for (let i = 0; i < 100; i++) tick(); }, wash };
    const io = new IntersectionObserver(([e]) => { if (calm) return; const was = on; on = e.isIntersecting; if (on && !was) id = requestAnimationFrame(tick); }); io.observe(cv);
    let lw = innerWidth; const rs = () => { if (innerWidth !== lw) { lw = innerWidth; size(); } }; addEventListener("resize", rs);
    cv.addEventListener("pointermove", move); cv.addEventListener("pointerdown", move);
    return () => { on = false; cancelAnimationFrame(id); io.disconnect(); removeEventListener("resize", rs); cv.removeEventListener("pointermove", move); cv.removeEventListener("pointerdown", move); };
  }, []);
  return (
    <div className="-mx-[clamp(18px,4vw,64px)]">
      <canvas ref={ref} className="block h-[64vh] min-h-[420px] w-full cursor-crosshair touch-pan-y bg-lime" role="img" aria-label="A violet line that curls endlessly as it follows the pointer" />
      <div className="wrap flex flex-wrap items-center gap-3 bg-violet py-6 text-white"><p className="mr-auto text-xl font-bold">Move over the page. The line will follow, badly.</p><button type="button" className="btn btn-pink" onClick={() => act.current.comb()}>Comb it</button><button type="button" className="btn" onClick={() => act.current.wash()}>Wash and start over</button></div>
    </div>
  );
}
