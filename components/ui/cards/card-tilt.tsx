"use client";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

export function CardTilt({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx);
  const rotateY = useSpring(ry);
  return (
    <motion.div style={{ rotateX, rotateY, transformPerspective: 700 }}
      onPointerMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 20);
        rx.set((0.5 - (e.clientY - r.top) / r.height) * 20);
      }}
      onPointerLeave={() => { rx.set(0); ry.set(0); }}
      className="w-64 rounded-2xl bg-[#2b3bd6] p-8 text-white shadow-xl">
      {children}
    </motion.div>
  );
}
