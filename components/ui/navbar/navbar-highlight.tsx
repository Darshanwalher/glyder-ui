"use client";
import { useId, useState } from "react";
import { motion } from "motion/react";

export function NavbarHighlight({ links = ["Home", "Work", "About", "Contact"] }) {
  const [active, setActive] = useState<string | null>(null);
  const id = useId();
  return (
    <nav onMouseLeave={() => setActive(null)} className="flex rounded-full bg-[#14163a] p-1 text-sm text-white">
      {links.map((l) => (
        <a key={l} href="#" onMouseEnter={() => setActive(l)} onFocus={() => setActive(l)} className="relative px-4 py-2">
          {active === l && <motion.span layoutId={id} className="absolute inset-0 rounded-full bg-[#2b3bd6]" />}
          <span className="relative">{l}</span>
        </a>
      ))}
    </nav>
  );
}
