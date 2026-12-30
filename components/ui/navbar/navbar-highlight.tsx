"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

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
  const firstKey = links[0] ? `${links[0].label}-${links[0].href}` : null;
  const [selected, setSelected] = useState<string | null>(firstKey);
  const [hovered, setHovered] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const id = useId();
  const activeKey = hovered ?? selected;

  return (
    <nav
      aria-label="Primary navigation"
      onMouseLeave={() => setHovered(null)}
      className="inline-flex flex-wrap items-center gap-0.5 rounded-full border border-zinc-200/90 bg-zinc-100/85 p-1.5 shadow-[0_8px_30px_-18px_rgba(0,0,0,0.22)] backdrop-blur-xl dark:border-zinc-800/90 dark:bg-zinc-900/85 dark:shadow-[0_8px_30px_-18px_rgba(0,0,0,0.8)]"
    >
      {links.map((link) => {
        const key = `${link.label}-${link.href}`;
        const isActive = activeKey === key;

        return (
          <a
            key={key}
            href={link.href}
            onMouseEnter={() => setHovered(key)}
            onFocus={() => setHovered(key)}
            onBlur={() => setHovered(null)}
            onClick={(e) => {
              e.preventDefault();
              setSelected(key);
            }}
            className={`relative rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
              isActive
                ? "text-white dark:text-zinc-950"
                : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={id}
                transition={
                  reduce
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 420, damping: 32 }
                }
                className="absolute inset-0 rounded-full bg-zinc-950 shadow-[0_4px_14px_-4px_rgba(0,0,0,0.35)] dark:bg-white dark:shadow-[0_4px_14px_-4px_rgba(255,255,255,0.2)]"
              />
            )}
            <span className="relative z-10">{link.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
