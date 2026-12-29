"use client";

import { useId, useState } from "react";
import { motion } from "motion/react";

export interface HighlightNavLink {
  label: string;
  href: string;
}

const defaultLinks: HighlightNavLink[] = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function NavbarHighlight({
  links = defaultLinks,
}: {
  links?: HighlightNavLink[];
}) {
  const [active, setActive] = useState<string | null>(null);
  const id = useId();

  return (
    <nav
      onMouseLeave={() => setActive(null)}
      className="flex flex-wrap rounded-full bg-[#14163a] p-1 text-sm text-white"
    >
      {links.map((link) => {
        const key = `${link.label}-${link.href}`;
        return (
          <a
            key={key}
            href={link.href}
            onMouseEnter={() => setActive(key)}
            onFocus={() => setActive(key)}
            onBlur={() => setActive(null)}
            className="relative px-4 py-2"
          >
            {active === key && (
              <motion.span
                layoutId={id}
                className="absolute inset-0 rounded-full bg-[#2b3bd6]"
              />
            )}
            <span className="relative">{link.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
