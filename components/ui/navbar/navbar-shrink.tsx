"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export interface NavLinkItem {
  label: string;
  href: string;
}

const defaultLinks: NavLinkItem[] = [
  { label: "Docs", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "Blog", href: "#" },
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
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const id = useId();
  const menuId = `${id}-menu`;

  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => setSmall(!e.isIntersecting));
    if (mark.current) seen.observe(mark.current);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const bar =
    "block h-[1.5px] w-4 rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none";

  return (
    <>
      <div ref={mark} className="h-px" />
      <nav
        aria-label="Main"
        className={`sticky top-3 z-20 mx-auto border backdrop-blur-2xl backdrop-saturate-150 transition-[width,border-radius,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1.2,0.36,1)] motion-reduce:transition-none ${
          small ? "w-[94%] sm:w-[82%]" : "w-full"
        } ${open ? "rounded-3xl" : small ? "rounded-[2rem]" : "rounded-2xl"} ${
          small || open
            ? "border-zinc-200 bg-white/75 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/10 dark:bg-zinc-950/75 dark:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.1)]"
            : "border-zinc-200/70 bg-white/90 shadow-sm dark:border-white/10 dark:bg-zinc-950/90"
        }`}
      >
        <div className="flex items-center justify-between gap-3 px-3 py-2">
          <a
            href="/"
            className="group inline-flex min-w-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-950 dark:text-white"
          >
            <span
              aria-hidden
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-b from-zinc-700 to-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] dark:from-white dark:to-zinc-300"
            >
              <span className="h-2.5 w-2.5 rotate-45 rounded-[3px] bg-white transition-transform duration-500 group-hover:rotate-[225deg] motion-reduce:transition-none dark:bg-zinc-950" />
            </span>
            <span className="truncate">{brand}</span>
          </a>

          <div
            className="hidden items-center sm:flex"
            onMouseLeave={() => setHovered(null)}
          >
            {links.map((link) => (
              <a
                key={`${link.label}-${link.href}`}
                href={link.href}
                onMouseEnter={() => setHovered(link.href)}
                onFocus={() => setHovered(link.href)}
                onBlur={() => setHovered(null)}
                className="relative rounded-full px-3.5 py-1.5 text-[13px] font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
              >
                {hovered === link.href && (
                  <motion.span
                    layoutId={`${id}-pill`}
                    aria-hidden
                    className="absolute inset-0 rounded-full bg-zinc-950/[0.06] dark:bg-white/10"
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 400, damping: 32 }
                    }
                  />
                )}
                <span className="relative">{link.label}</span>
              </a>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={ctaHref}
              className="group relative overflow-hidden rounded-full bg-gradient-to-b from-zinc-800 to-zinc-950 px-4 py-2 text-xs font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-transform active:scale-[0.97] dark:from-white dark:to-zinc-200 dark:text-zinc-950"
            >
              <span
                aria-hidden
                className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-[left] duration-700 group-hover:left-[130%] motion-reduce:hidden dark:via-zinc-950/10"
              />
              <span className="relative">{ctaLabel}</span>
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={menuId}
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-9 w-9 place-items-center rounded-full border border-zinc-200 text-zinc-950 sm:hidden dark:border-white/10 dark:text-white"
            >
              <span aria-hidden className="space-y-[5px]">
                <span className={`${bar} ${open ? "translate-y-[3.25px] rotate-45" : ""}`} />
                <span className={`${bar} ${open ? "-translate-y-[3.25px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>

        <div id={menuId} className="sm:hidden">
          <AnimatePresence initial={false}>
            {open && (
              <motion.ul
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                {links.map((link) => (
                  <li
                    key={`${link.label}-${link.href}`}
                    className="border-t border-zinc-200/70 px-5 dark:border-white/10"
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block py-3.5 text-lg font-semibold tracking-tight text-zinc-950 dark:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </>
  );
}