"use client";
import { motion, useReducedMotion } from "motion/react";

export function FooterWordmark({ brand = "ACME" }) {
  const reduce = useReducedMotion();
  return (
    <footer className="w-full rounded-xl bg-[#14163a] p-4 text-center text-white">
      <motion.div aria-label={brand} initial={reduce ? false : "hidden"} whileInView="shown"
        transition={{ staggerChildren: 0.07 }} className="flex justify-center overflow-hidden text-6xl font-extrabold">
        {brand.split("").map((c, i) => (
          <motion.span aria-hidden key={i} variants={{ hidden: { y: "100%" }, shown: { y: 0 } }}>{c}</motion.span>
        ))}
      </motion.div>
      <p className="text-sm opacity-70">© {brand}</p>
    </footer>
  );
}
