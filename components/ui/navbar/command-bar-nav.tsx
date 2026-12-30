"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, MagnifyingGlass } from "@phosphor-icons/react";

gsap.registerPlugin(useGSAP);

export interface CommandNavLink {
  label: string;
  href: string;
}

export interface CommandBarNavProps {
  brand?: string;
  links?: CommandNavLink[];
  ctaLabel?: string;
  ctaHref?: string;
  quickActions?: { label: string; category: string; href: string }[];
}

const DEFAULT_LINKS: CommandNavLink[] = [
  { label: "Features", href: "#features" },
  { label: "Showcase", href: "#showcase" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "#docs" },
];

const DEFAULT_ACTIONS = [
  { label: "Open documentation", category: "Navigate", href: "#docs" },
  { label: "Explore showcase", category: "Navigate", href: "#showcase" },
  { label: "View pricing tiers", category: "Navigate", href: "#pricing" },
  { label: "Contact sales team", category: "Action", href: "#contact" },
];

export function CommandBarNav({
  brand = "Atelier",
  links = DEFAULT_LINKS,
  ctaLabel = "Start free",
  ctaHref = "#start",
  quickActions = DEFAULT_ACTIONS,
}: CommandBarNavProps) {
  const [active, setActive] = useState(links[0]?.href ?? "#features");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState("");

  const rootRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const paletteRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = quickActions.filter((action) =>
    `${action.label} ${action.category}`
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  );

  // GSAP sliding underline indicator
  useGSAP(
    () => {
      const nav = navRef.current;
      const indicator = indicatorRef.current;
      if (!nav || !indicator) return;

      const activeLink = nav.querySelector<HTMLElement>(
        `[data-nav-href="${active}"]`
      );
      if (!activeLink) return;

      const targetX = activeLink.offsetLeft + 14;
      const targetWidth = Math.max(0, activeLink.offsetWidth - 28);

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(indicator, { x: targetX, width: targetWidth, opacity: 1 });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(indicator, {
          x: targetX,
          width: targetWidth,
          opacity: 1,
          duration: 0.42,
          ease: "power4.out",
        });
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [active] }
  );

  // GSAP popover entrance animation
  useGSAP(
    () => {
      const panel = paletteRef.current;
      if (!panel || !paletteOpen) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          panel,
          { opacity: 0, y: -10, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.28,
            ease: "power3.out",
          }
        );
        gsap.fromTo(
          panel.querySelectorAll("li"),
          { opacity: 0, y: 6 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.03,
            duration: 0.22,
            ease: "power2.out",
            delay: 0.04,
          }
        );
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [paletteOpen] }
  );

  useEffect(() => {
    if (!paletteOpen) return;
    requestAnimationFrame(() => inputRef.current?.focus());
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPaletteOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [paletteOpen]);

  return (
    <div ref={rootRef} className="relative w-full">
      <header className="relative z-20 flex h-16 w-full items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-white/90 px-4 shadow-[0_12px_36px_-22px_rgba(0,0,0,0.2)] backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/90 sm:px-6">
        {/* Brand */}
        <a
          href="#features"
          onClick={(e) => {
            e.preventDefault();
            setActive(links[0]?.href ?? "#features");
          }}
          className="inline-flex shrink-0 items-center gap-2.5 text-sm font-bold tracking-tight text-zinc-950 dark:text-white"
        >
          <span
            aria-hidden
            className="grid h-7 w-7 place-items-center rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-zinc-950 dark:bg-white" />
          </span>
          <span>{brand}</span>
        </a>

        {/* Minimal underline links with GSAP gliding indicator */}
        <nav
          ref={navRef}
          aria-label="Primary"
          className="relative hidden h-full items-center gap-1 md:flex"
        >
          {links.map((link) => {
            const isCurrent = active === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                data-nav-href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  setActive(link.href);
                }}
                className={`relative inline-flex h-full items-center px-3.5 text-[13px] font-medium transition-colors duration-200 ${
                  isCurrent
                    ? "text-zinc-950 dark:text-white"
                    : "text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                }`}
              >
                <span>{link.label}</span>
              </a>
            );
          })}
          <span
            ref={indicatorRef}
            aria-hidden
            className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] bg-zinc-950 opacity-0 dark:bg-white"
          />
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setPaletteOpen((prev) => !prev)}
            aria-label="Quick search"
            aria-expanded={paletteOpen}
            className="inline-flex h-9 items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 text-xs font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white"
          >
            <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded border border-zinc-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 sm:inline">
              ⌘K
            </kbd>
          </button>

          <a
            href={ctaHref}
            onClick={(e) => e.preventDefault()}
            className="inline-flex h-9 items-center rounded-full bg-zinc-950 px-4 text-xs font-semibold text-white transition-all duration-150 hover:bg-zinc-800 active:scale-[0.97] dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            {ctaLabel}
          </a>
        </div>
      </header>

      {/* Inline quick-jump palette popover */}
      {paletteOpen && (
        <div
          ref={paletteRef}
          role="dialog"
          aria-label="Quick jump commands"
          className="mx-auto mt-2 w-full max-w-md overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
        >
          <div className="flex items-center gap-2.5 border-b border-zinc-200 px-3.5 py-2.5 dark:border-zinc-800">
            <MagnifyingGlass
              className="h-4 w-4 shrink-0 text-zinc-400"
              aria-hidden
            />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Jump to..."
              className="w-full bg-transparent text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none dark:text-white"
            />
          </div>
          <ul className="max-h-52 overflow-y-auto p-1.5">
            {filtered.length === 0 ? (
              <li className="px-3 py-6 text-center text-xs text-zinc-500">
                No matching commands
              </li>
            ) : (
              filtered.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setPaletteOpen(false);
                      setQuery("");
                    }}
                    className="group flex items-center justify-between rounded-xl px-3 py-2 text-sm text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-white"
                  >
                    <span>{item.label}</span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-400">
                      {item.category}
                      <ArrowRight
                        className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100"
                        aria-hidden
                      />
                    </span>
                  </a>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

export default CommandBarNav;
