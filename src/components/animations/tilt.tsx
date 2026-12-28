"use client";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

/** Card tilt with a soft light that follows the pointer. Mouse only. */
export function Tilt({ children, className, max = 5, glow = "rgb(66 165 255 / 0.28)" }: { children: React.ReactNode; className?: string; max?: number; glow?: string }) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5), py = useMotionValue(0.5), on = useMotionValue(0);
  const spring = { stiffness: 220, damping: 24 };
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), spring);
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const opacity = useSpring(on, { stiffness: 200, damping: 30 });
  const x = useTransform(px, (v) => `${v * 100}%`), y = useTransform(py, (v) => `${v * 100}%`);
  const background = useMotionTemplate`radial-gradient(22rem circle at ${x} ${y}, ${glow}, transparent 70%)`;
  return (
    <motion.div
      className={cn("relative", className)}
      style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformPerspective: 1100 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width); py.set((e.clientY - r.top) / r.height); on.set(1);
      }}
      onPointerLeave={() => { px.set(0.5); py.set(0.5); on.set(0); }}
    >
      {children}
      <motion.span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit]" style={{ background, opacity }} />
    </motion.div>
  );
}
