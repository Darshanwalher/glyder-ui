"use client";
import { useState } from "react";
import { motion } from "motion/react";

export function CardStack({ cards = ["Plan", "Build", "Ship"] }) {
  const [open, setOpen] = useState(false);
  const middle = (cards.length - 1) / 2;
  return (
    <button aria-expanded={open} onClick={() => setOpen(!open)}
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      className="relative h-36 w-64">
      {cards.map((c, i) => (
        <motion.span key={c} animate={{ x: open ? (i - middle) * 70 : 0, rotate: (i - middle) * (open ? 10 : 3) }}
          className="absolute left-20 top-2 grid h-32 w-24 place-items-center rounded-xl border-2 border-white bg-[#14163a] font-bold text-white">
          {c}
        </motion.span>
      ))}
    </button>
  );
}
