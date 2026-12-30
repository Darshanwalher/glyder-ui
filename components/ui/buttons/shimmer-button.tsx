"use client";

import { motion, useReducedMotion } from "motion/react";
import { Sparkle } from "@phosphor-icons/react";

interface ShimmerButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export function ShimmerButton({
  children,
  onClick,
  className = "",
}: ShimmerButtonProps) {
  const reduce = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={reduce ? undefined : { y: -1, scale: 1.015 }}
      whileTap={reduce ? undefined : { scale: 0.975 }}
      transition={{ type: "spring", stiffness: 420, damping: 24 }}
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full p-[1.5px] shadow-md shadow-[#2b3bd6]/20 ${className}`}
    >
      {/* Rotating cobalt sheen border */}
      <motion.span
        aria-hidden
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
        className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_250deg,#2b3bd6_305deg,#93a0ff_340deg,transparent_360deg)]"
      />

      {/* Inner surface */}
      <span className="relative z-10 inline-flex items-center gap-2 rounded-full bg-[#14163a] px-6 py-3 text-sm font-semibold text-white transition-colors group-hover:bg-[#1a1d4d]">
        <Sparkle className="h-4 w-4 text-[#93a0ff]" aria-hidden />
        <span>{children}</span>
      </span>
    </motion.button>
  );
}
