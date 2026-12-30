"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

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
  ctaLabel = "Get started",
  ctaHref = "/signup",
}: {
  brand?: string;
  links?: NavLinkItem[];
  ctaLabel?: string;
  ctaHref?: string;
}) {
  const mark = useRef<HTMLDivElement>(null);
  const [small, setSmall] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => setSmall(!e.isIntersecting));
    if (mark.current) seen.observe(mark.current);
    return () => seen.disconnect();
  }, []);

  return (
    <>
      <div ref={mark} className="h-px" />
      <motion.nav
        animate={
          reduce
            ? { width: small ? "82%" : "100%", borderRadius: small ? 999 : 14 }
            : {
                width: small ? "80%" : "100%",
                borderRadius: small ? 999 : 14,
                y: small ? 4 : 0,
              }
        }
        transition={{ type: "spring", stiffness: 320, damping: 30 }}
        className={`sticky top-3 z-20 mx-auto flex items-center justify-between gap-4 border px-4 py-2.5 backdrop-blur-xl transition-shadow duration-300 ${
          small
            ? "border-zinc-200/90 bg-white/85 shadow-[0_14px_40px_-16px_rgba(0,0,0,0.22)] dark:border-zinc-800/90 dark:bg-zinc-950/85 dark:shadow-[0_14px_40px_-16px_rgba(0,0,0,0.8)]"
            : "border-zinc-200/80 bg-white/95 shadow-[0_2px_12px_-6px_rgba(0,0,0,0.08)] dark:border-zinc-800/80 dark:bg-zinc-950/95"
        }`}
      >
        <a
          href="/"
          className="inline-flex shrink-0 items-center gap-2 text-sm font-bold tracking-tight text-zinc-950 dark:text-white"
        >
          <span
            aria-hidden
            className="h-2.5 w-2.5 rounded-full bg-zinc-950 ring-4 ring-zinc-950/10 dark:bg-white dark:ring-white/15"
          />
          <span>{brand}</span>
        </a>

        <div className="hidden items-center gap-1 sm:flex">
          {links.map((link) => (
            <a
              key={`${link.label}-${link.href}`}
              href={link.href}
              className="rounded-full px-3 py-1.5 text-[13px] font-medium text-zinc-600 transition-colors duration-150 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href={ctaHref}
          className="shrink-0 rounded-full bg-zinc-950 px-3.5 py-1.5 text-xs font-semibold text-white transition-all duration-150 hover:bg-zinc-800 active:scale-[0.97] dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
        >
          {ctaLabel}
        </a>
      </motion.nav>
    </>
  );
}
