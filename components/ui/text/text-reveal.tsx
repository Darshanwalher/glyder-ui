"use client";
import { motion, useReducedMotion } from "motion/react";

export function TextReveal({ text }: { text: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.p className="text-3xl font-bold" aria-label={text} initial={reduce ? false : "hidden"} whileInView="shown" viewport={{ once: true }}>
      {text.split(" ").map((word, i) => (
        <span key={i} aria-hidden className="mr-2 inline-block overflow-hidden pb-1">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: "110%" }, shown: { y: 0 } }}
            transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.p>
  );
}
