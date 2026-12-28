"use client";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef } from "react";
import { ChartNoAxesCombined, CodeXml, Workflow } from "lucide-react";
import geometry from "./sibo-geometry.json";

/**
 * Sibo is rendered in 3D (tools/blender) as separate body, head and arm layers.
 * Each layer moves at its own depth, which gives real parallax for the cost of three
 * small images instead of a WebGL scene. Eyes are SVG so they can blink and look around.
 */
const line = (pts: number[][]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join("");
const times = (k: number) => (n: number) => n * k;
const pct = (v: number[]) => `${v[0] * 100}% ${v[1] * 100}%`;

function Layer({ x, y, rotate, origin, children }: { x: MotionValue<number>; y: MotionValue<number>; rotate?: MotionValue<number>; origin?: string; children: React.ReactNode }) {
  return <motion.div className="absolute inset-0" style={{ x, y, rotate, transformOrigin: origin }}>{children}</motion.div>;
}

export function SiboStage() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const spring = { stiffness: 70, damping: 16, mass: 0.7 };
  const mx = useSpring(useMotionValue(0), spring), my = useSpring(useMotionValue(0), spring);

  useEffect(() => {
    if (reduce || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      const r = ref.current?.getBoundingClientRect(); if (!r || r.bottom < 0) return;
      mx.set(Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (innerWidth / 2))));
      my.set(Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height * 0.4)) / (innerHeight / 2))));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my, reduce]);

  const bodyX = useTransform(mx, times(7)), bodyY = useTransform(my, times(5));
  const headX = useTransform(mx, times(13)), headY = useTransform(my, times(9)), headR = useTransform(mx, times(3.5));
  const eyeX = useTransform(mx, times(13)), eyeY = useTransform(my, times(11));
  const farX = useTransform(mx, times(-14)), farY = useTransform(my, times(-10));
  const nearX = useTransform(mx, times(30)), nearY = useTransform(my, times(20));
  const img = "h-full w-full select-none";
  const tile = "grid place-items-center rounded-[22%] border border-electric/45 bg-linear-to-br from-blue/45 to-navy-3/40 text-[#cfe6ff] shadow-xl shadow-black/30";

  return (
    <div ref={ref} className="relative aspect-square w-full" aria-hidden="true">
      {/* orbit, far half */}
      <Orbit half="back" />
      <motion.div className="absolute inset-0" style={{ x: farX, y: farY }}>
        <div className={`${tile} float absolute top-[14%] left-[74%] w-[17%] rotate-[-5deg] aspect-square`}><ChartNoAxesCombined className="h-1/2 w-1/2" strokeWidth={1.6} /></div>
        <div className={`${tile} float absolute top-[30%] left-[4%] w-[11%] rotate-[-9deg] aspect-square opacity-80 [animation-delay:-2s]`}><Workflow className="h-1/2 w-1/2" strokeWidth={1.6} /></div>
      </motion.div>
      <div className="float absolute inset-[3%] [animation-duration:6.5s]">
        <Layer x={bodyX} y={bodyY}><Image src="/mascot/hero-body.webp" alt="" width={1300} height={1300} sizes="(width < 64rem) 92vw, 44rem" preload fetchPriority="high" className={img} /></Layer>
        <Layer x={bodyX} y={bodyY}>
          <div className="sway h-full w-full" style={{ transformOrigin: pct(geometry.shoulder) }}><Image src="/mascot/hero-arm.webp" alt="" width={1300} height={1300} sizes="(width < 64rem) 92vw, 44rem" loading="eager" className={img} /></div>
        </Layer>
        <Layer x={headX} y={headY} rotate={headR} origin={pct(geometry.pivot)}>
          <Image src="/mascot/hero-head.webp" alt="" width={1300} height={1300} sizes="(width < 64rem) 92vw, 44rem" preload fetchPriority="high" className={img} />
          <motion.svg viewBox="0 0 1000 1000" className="absolute inset-0 h-full w-full overflow-visible" style={{ x: eyeX, y: eyeY }}>
            {geometry.eyes.map((e, i) => (
              <g key={i} className="blink">
                <path d={line(e)} fill="none" stroke="#2f9dff" strokeOpacity=".32" strokeWidth="28" strokeLinecap="round" />
                <path d={line(e)} fill="none" stroke="#8fe6ff" strokeWidth="13.5" strokeLinecap="round" />
              </g>
            ))}
          </motion.svg>
        </Layer>
      </div>
      <motion.div className="absolute inset-0" style={{ x: nearX, y: nearY }}>
        <div className={`${tile} float absolute top-[62%] left-[78%] w-[18%] rotate-[11deg] aspect-square [animation-delay:-3.5s]`}><CodeXml className="h-1/2 w-1/2" strokeWidth={1.6} /></div>
      </motion.div>
      <Orbit half="front" />
    </div>
  );
}

function Orbit({ half }: { half: "back" | "front" }) {
  const d = half === "back" ? "M20 500A480 148 0 0 1 980 500" : "M980 500A480 148 0 0 1 20 500";
  const id = `orbit-${half}`;
  return (
    <svg viewBox="0 0 1000 1000" className="absolute inset-0 h-full w-full overflow-visible">
      <defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1="20" y1="0" x2="980" y2="0"><stop stopColor="#79e65a" /><stop offset=".45" stopColor="#42a5ff" /><stop offset="1" stopColor="#42a5ff" stopOpacity={half === "back" ? 0.25 : 0.9} /></linearGradient></defs>
      <g transform="rotate(-19 500 500) translate(0 95)" fill="none" strokeLinecap="round">
        <path d={d} stroke={`url(#${id})`} strokeWidth="9" opacity=".16" />
        <path d={d} stroke={`url(#${id})`} strokeWidth="2.6" opacity={half === "back" ? 0.6 : 1} />
        <path d={d} pathLength={100} className="orbit-glint" stroke="#e9fbff" strokeWidth="4" style={{ animationDelay: half === "back" ? "0s" : "-3.5s" }} />
      </g>
    </svg>
  );
}
