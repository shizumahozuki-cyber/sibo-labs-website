"use client";

import { useEffect, useRef } from "react";

type Body = { x: number; y: number; vx: number; vy: number; a: number; w: number; r: number; k: number; c: string; t: string; ink: string };
const tones = ["#b9ff2c", "#ff5cab", "#6d2bff", "#ffc81f", "#ff5a1f", "#2f5bff", "#f3f0ea"];

/** A pit of shapes with weight. They fall, stack, look at the pointer and get out of its way. */
export function Pit({ letters = "PLAYFORM", count = 22, className = "" }: { letters?: string; count?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; const g = cv?.getContext("2d"); if (!cv || !g) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, id = 0, on = false, last = 0; const ptr = { x: -999, y: -999, vx: 0, vy: 0, t: 0 }; let all: Body[] = [];
    const size = () => { const b = cv.getBoundingClientRect(); const d = Math.min(2, devicePixelRatio || 1); W = b.width; H = b.height; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); };
    const make = (i: number, x: number, y: number, t = ""): Body => { const base = Math.max(24, Math.min(62, W / 25)); const r = t ? base * 1.12 : base * (0.62 + ((i * 37) % 10) / 13); const c = tones[(i * 3 + (t ? 1 : 0)) % tones.length]; return { x, y, vx: ((i * 53) % 9 - 4) * 20, vy: 0, a: (i * 1.3) % 6, w: ((i * 29) % 7) - 3, r, k: t ? 9 : i % 6, c, t, ink: c === "#6d2bff" || c === "#2f5bff" ? "#fff" : "#0c0a12" }; };
    const fill = () => { const n = W < 700 ? Math.round(count * 0.6) : count; all = []; [...letters].forEach((c, i) => all.push(make(i, (W * (i + 0.7)) / (letters.length + 0.4), -60 - (i % 3) * 90, c))); for (let i = 0; i < n; i++) all.push(make(i + 11, (W * ((i * 0.618) % 1)) * 0.92 + W * 0.04, -260 - i * 46)); };
    const step = (dt: number) => {
      for (const b of all) {
        b.vy += 1900 * dt; const dx = b.x - ptr.x, dy = b.y - ptr.y, d = Math.hypot(dx, dy), reach = b.r + 58;
        if (d < reach && d > 0.1) { const f = (reach - d) * 60; b.vx += (dx / d) * f * dt * 9 + ptr.vx * 0.05; b.vy += (dy / d) * f * dt * 9 + ptr.vy * 0.05; }
        b.vx *= 0.998; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.w * dt; b.w *= 0.992;
      }
      for (let k = 0; k < 6; k++) {
        for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
          const a = all[i], b = all[j]; const dx = b.x - a.x, dy = b.y - a.y, m = a.r + b.r, q = dx * dx + dy * dy; if (q >= m * m || q === 0) continue;
          const d = Math.sqrt(q), nx = dx / d, ny = dy / d, ma = a.r * a.r, mb = b.r * b.r, sum = ma + mb, push = (m - d) * 0.8;
          a.x -= nx * push * (mb / sum); a.y -= ny * push * (mb / sum); b.x += nx * push * (ma / sum); b.y += ny * push * (ma / sum);
          const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (rv < 0) { const im = -(1 + (rv < -160 ? 0.32 : 0)) * rv; a.vx -= nx * im * (mb / sum); a.vy -= ny * im * (mb / sum); b.vx += nx * im * (ma / sum); b.vy += ny * im * (ma / sum); }
          const tv = (b.vx - a.vx) * -ny + (b.vy - a.vy) * nx - (a.w * a.r + b.w * b.r); a.w += (tv / a.r) * 0.03; b.w += (tv / b.r) * 0.03;
        }
        for (const b of all) {
          if (b.y > H - b.r) { b.y = H - b.r; if (b.vy > 0) b.vy *= b.vy > 160 ? -0.34 : 0; const slip = b.vx - b.w * b.r; b.vx -= slip * 0.05; b.w += (slip / b.r) * 0.1; }
          if (b.x < b.r) { b.x = b.r; if (b.vx < 0) b.vx *= -0.4; } if (b.x > W - b.r) { b.x = W - b.r; if (b.vx > 0) b.vx *= -0.4; }
        }
      }
      ptr.vx *= 0.8; ptr.vy *= 0.8;
    };
    const eye = (b: Body, x: number, y: number, s: number) => { const dx = ptr.x - b.x, dy = ptr.y - b.y, d = Math.hypot(dx, dy) || 1, c = Math.cos(-b.a), n = Math.sin(-b.a), ux = (dx * c - dy * n) / d, uy = (dx * n + dy * c) / d; g.fillStyle = "#fff"; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); g.fillStyle = "#0c0a12"; g.beginPath(); g.arc(x + ux * s * 0.42, y + uy * s * 0.42, s * 0.52, 0, 7); g.fill(); };
    const draw = () => {
      g.clearRect(0, 0, W, H);
      for (const b of all) {
        const r = b.r; g.save(); g.translate(b.x, b.y); g.rotate(b.a); g.fillStyle = b.c; g.beginPath();
        if (b.k === 0) { g.arc(0, 0, r, 0, 7); g.fill(); eye(b, -r * 0.34, -r * 0.12, r * 0.29); eye(b, r * 0.34, -r * 0.12, r * 0.29); }
        else if (b.k === 1) { g.roundRect(-r * 0.84, -r * 0.84, r * 1.68, r * 1.68, r * 0.3); g.fill(); }
        else if (b.k === 2) { g.arc(0, 0, r * 0.76, 0, 7); g.lineWidth = r * 0.48; g.strokeStyle = b.c; g.stroke(); }
        else if (b.k === 3) { for (let i = 0; i < 24; i++) { const q = i % 2 ? 0.74 : 1.04, a = (i / 24) * 6.283; g.lineTo(Math.cos(a) * r * q, Math.sin(a) * r * q); } g.fill(); eye(b, 0, 0, r * 0.38); }
        else if (b.k === 4) { g.arc(0, -r * 0.2, r, 0, Math.PI); g.fill(); }
        else if (b.k === 5) { for (let i = 0; i < 4; i++) { g.moveTo(0, 0); g.arc(Math.cos(i * 1.5708) * r * 0.5, Math.sin(i * 1.5708) * r * 0.5, r * 0.5, 0, 7); } g.fill(); }
        else { g.arc(0, 0, r, 0, 7); g.fill(); g.fillStyle = b.ink; g.font = `${r * 1.18}px "Dela Gothic One", sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(b.t, 0, r * 0.06); }
        g.restore();
      }
    };
    const loop = (t: number) => { const dt = Math.min(0.032, (t - last) / 1000 || 0.016); last = t; step(dt / 2); step(dt / 2); draw(); if (on) id = requestAnimationFrame(loop); };
    size(); fill();
    if (calm) { for (let i = 0; i < 900; i++) step(0.012); draw(); }
    const io = new IntersectionObserver(([e]) => { if (calm) return; const was = on; on = e.isIntersecting; if (on && !was) { last = performance.now(); id = requestAnimationFrame(loop); } }, { threshold: 0.05 }); io.observe(cv);
    const ro = new ResizeObserver(() => { const w = W; size(); if (Math.abs(w - W) > 60) { fill(); if (calm) { for (let i = 0; i < 900; i++) step(0.012); } } if (calm) draw(); }); ro.observe(cv);
    const move = (e: PointerEvent) => { const b = cv.getBoundingClientRect(); const x = e.clientX - b.left, y = e.clientY - b.top, dt = Math.max(8, e.timeStamp - ptr.t); if (ptr.x > -900) { ptr.vx = Math.max(-1500, Math.min(1500, ((x - ptr.x) * 1000) / dt)); ptr.vy = Math.max(-1500, Math.min(1500, ((y - ptr.y) * 1000) / dt)); } ptr.x = x; ptr.y = y; ptr.t = e.timeStamp; };
    const out = () => { ptr.x = -999; ptr.y = -999; };
    const drop = (e: PointerEvent) => { move(e); if (all.length < 70) for (let i = 0; i < 3; i++) all.push(make(all.length * 5 + i, e.clientX - cv.getBoundingClientRect().left + (i - 1) * 40, -40 - i * 40)); };
    const host = cv.parentElement ?? cv; host.addEventListener("pointermove", move, { passive: true }); host.addEventListener("pointerleave", out); cv.addEventListener("pointerdown", drop);
    return () => { on = false; cancelAnimationFrame(id); io.disconnect(); ro.disconnect(); host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", out); cv.removeEventListener("pointerdown", drop); };
  }, [letters, count]);
  return <canvas ref={ref} className={`touch-pan-y ${className}`} aria-hidden="true" />;
}
