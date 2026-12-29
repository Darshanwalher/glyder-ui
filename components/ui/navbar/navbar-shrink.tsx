"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

export interface NavLinkItem {
  label: string;
  href: string;
}

const defaultLinks: NavLinkItem[] = [
  { label: "Docs", href: "/docs" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
];

export function NavbarShrink({
  brand = "Acme",
  links = defaultLinks,
}: {
  brand?: string;
  links?: NavLinkItem[];
}) {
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
      <motion.nav
        animate={{ width: small ? "75%" : "100%", borderRadius: small ? 999 : 8 }}
        className="sticky top-2 z-20 mx-auto flex items-center justify-between bg-[#14163a] px-5 py-3 text-sm text-white"
      >
        <strong>{brand}</strong>
        <div className="flex gap-4">
          {links.map((link) => (
            <a
              key={`${link.label}-${link.href}`}
              href={link.href}
              className="transition-opacity hover:opacity-80"
            >
              {link.label}
            </a>
          ))}
        </div>
      </motion.nav>
    </>
  );
}
