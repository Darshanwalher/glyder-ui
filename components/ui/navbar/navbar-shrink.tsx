"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

export function NavbarShrink({ brand = "Acme", links = ["Docs", "Pricing", "Blog"] }) {
  const mark = useRef<HTMLDivElement>(null);
  const [small, setSmall] = useState(false);
  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => setSmall(!e.isIntersecting));
    if (mark.current) seen.observe(mark.current);
    return () => seen.disconnect();
  }, []);

  return (
    <>
      <div ref={mark} className="h-px" />
      <motion.nav animate={{ width: small ? "75%" : "100%", borderRadius: small ? 999 : 8 }}
        className="sticky top-2 z-20 mx-auto flex items-center justify-between bg-[#14163a] px-5 py-3 text-sm text-white">
        <strong>{brand}</strong>
        <div className="flex gap-4">{links.map((l) => <a key={l} href="#">{l}</a>)}</div>
      </motion.nav>
    </>
  );
}
