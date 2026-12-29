"use client";
import { motion, useMotionValue, useMotionTemplate } from "motion/react";

export function SpotlightCard({ children }: { children: React.ReactNode }) {
  const x = useMotionValue(-300);
  const y = useMotionValue(-300);
  const background = useMotionTemplate`radial-gradient(180px circle at ${x}px ${y}px, rgba(120,140,255,.45), transparent 80%)`;

  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      className="relative w-72 overflow-hidden rounded-2xl bg-[#14163a] p-8 text-white"
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ background }} />
      <div className="relative">{children}</div>
    </div>
  );
}
