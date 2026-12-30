"use client";

import { useEffect, useRef, useState } from "react";

export interface ShutterNavLink {
  label: string;
  href: string;
}

export interface ShutterNavProps {
  /** First monogram character shown when folded (e.g. "G"). */
  firstInitial?: string;
  /** Remainder of the first word that folds away on scroll (e.g. "LYDER "). */
  firstRest?: string;
  /** Second monogram character shown when folded (e.g. "S"). */
  secondInitial?: string;
  /** Remainder of the second word that folds away on scroll (e.g. "TUDIO"). */
  secondRest?: string;
  links?: ShutterNavLink[];
  /** When true, runs inside a self-contained scrollable preview box. */
  scoped?: boolean;
}

const DEFAULT_LINKS: ShutterNavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const EASE = "ease-[cubic-bezier(0.76,0,0.24,1)]";
const STRIPS = [0, 60, 120, 60, 0];

function Fold({
  folded,
  children,
}: {
  folded: boolean;
  children: React.ReactNode;
}) {
  return (
    <span
      className={`inline-block overflow-hidden whitespace-pre align-bottom transition-[max-width,opacity] duration-700 motion-reduce:transition-none max-sm:max-w-0 max-sm:opacity-0 ${EASE} ${
        folded ? "max-w-0 opacity-0" : "max-w-[10ch] opacity-100"
      }`}
    >
      {children}
    </span>
  );
}

export function ShutterNav({
  firstInitial = "G",
  firstRest = "LYDER ",
  secondInitial = "S",
  secondRest = "TUDIO",
  links = DEFAULT_LINKS,
  scoped = false,
}: ShutterNavProps) {
  const [active, setActive] = useState(links[0]?.href ?? "#home");
  const [hovered, setHovered] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const [folded, setFolded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const target = hovered ?? active;

  useEffect(() => {
    const el = scoped ? scrollerRef.current : null;
    if (scoped && !el) return;

    let lastY = el ? el.scrollTop : window.scrollY;

    const onScroll = () => {
      const y = el ? el.scrollTop : window.scrollY;
      const max = el
        ? el.scrollHeight - el.clientHeight
        : document.documentElement.scrollHeight - window.innerHeight;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${
          max > 0 ? Math.min(y / max, 1) : 0
        })`;
      }

      setFolded(y > 60);
      if (y < 60) setHidden(false);
      else if (Math.abs(y - lastY) > 6) setHidden(y > lastY);
      lastY = y;
    };

    onScroll();
    const scrollTarget = el ?? window;
    scrollTarget.addEventListener("scroll", onScroll, { passive: true });

    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => {
      if (wide.matches) setMenuOpen(false);
    };
    wide.addEventListener("change", onWide);

    return () => {
      scrollTarget.removeEventListener("scroll", onScroll);
      wide.removeEventListener("change", onWide);
    };
  }, [scoped]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const headerContent = (
    <>
      <header
        className={`pointer-events-none z-30 flex h-[5rem] w-full items-center justify-between px-6 text-white mix-blend-difference transition-transform duration-700 focus-within:translate-y-0 motion-reduce:transition-none md:px-10 ${
          scoped ? "sticky top-0" : "fixed left-0 top-0"
        } ${EASE} ${hidden && !menuOpen ? "-translate-y-full" : "translate-y-0"}`}
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            setActive(links[0]?.href ?? "#home");
            if (scoped && scrollerRef.current) {
              scrollerRef.current.scrollTo({ top: 0, behavior: "smooth" });
            } else {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          aria-label={`${firstInitial}${firstRest}${secondInitial}${secondRest}, go home`}
          className="pointer-events-auto text-lg font-semibold tracking-[0.04em] max-lg:inline-flex max-lg:min-h-11 max-lg:items-center"
        >
          <span aria-hidden="true">
            {firstInitial}
            <Fold folded={folded}>{firstRest}</Fold>
            {secondInitial}
            <Fold folded={folded}>{secondRest}</Fold>
          </span>
        </a>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="shutter-mobile-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
          className="pointer-events-auto flex h-11 w-11 items-center justify-center lg:hidden"
        >
          <span aria-hidden="true" className="relative block h-3 w-5">
            <span
              className={`absolute left-0 top-0 h-px w-full origin-center bg-current transition-transform duration-200 motion-reduce:transition-none ${
                menuOpen ? "translate-y-[5px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[5px] h-px w-full bg-current ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[10px] h-px w-full origin-center bg-current transition-transform duration-200 motion-reduce:transition-none ${
                menuOpen ? "-translate-y-[5px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>

        <nav
          aria-label="Primary"
          onMouseLeave={() => setHovered(null)}
          className="pointer-events-auto hidden gap-2 lg:flex"
        >
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => {
                e.preventDefault();
                setActive(href);
                setMenuOpen(false);
              }}
              onMouseEnter={() => setHovered(href)}
              onFocus={() => setHovered(href)}
              onBlur={() => setHovered(null)}
              aria-current={active === href ? "page" : undefined}
              className="relative px-3 py-1.5 text-sm font-medium"
            >
              {/* Five staggered strips rise behind the label */}
              <span aria-hidden="true" className="absolute inset-0 flex">
                {STRIPS.map((delay, i) => (
                  <span
                    key={i}
                    style={{ transitionDelay: `${delay}ms` }}
                    className={`-mr-px flex-1 origin-bottom bg-white transition-transform duration-500 motion-reduce:transition-none ${EASE} ${
                      target === href ? "scale-y-100" : "scale-y-0"
                    }`}
                  />
                ))}
              </span>
              <span className="relative text-white mix-blend-difference">
                {label}
              </span>
            </a>
          ))}
        </nav>
      </header>

      {menuOpen && (
        <nav
          id="shutter-mobile-nav"
          aria-label="Mobile primary"
          className={`z-30 bg-white px-6 py-2 text-black lg:hidden ${
            scoped ? "sticky top-[5rem]" : "fixed inset-x-0 top-[5rem]"
          }`}
        >
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => {
                e.preventDefault();
                setActive(href);
                setMenuOpen(false);
              }}
              aria-current={active === href ? "page" : undefined}
              className="flex min-h-11 items-center text-sm font-medium"
            >
              {label}
            </a>
          ))}
        </nav>
      )}

      {/* Scroll progress indicator */}
      <div
        ref={progressRef}
        aria-hidden="true"
        style={{ transform: "scaleX(0)" }}
        className={`pointer-events-none left-0 top-0 z-40 h-[2px] w-full origin-left bg-white mix-blend-difference ${
          scoped ? "sticky" : "fixed"
        }`}
      />
    </>
  );

  if (scoped) {
    return (
      <div className="relative w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800">
        <div
          ref={scrollerRef}
          className="h-80 w-full overflow-y-auto overscroll-contain bg-white"
        >
          {headerContent}
          <div className="flex h-52 items-center justify-center bg-white px-6 text-center text-sm text-zinc-500">
            Hover links to trigger the 5-strip shutter · Scroll down to fold the monogram ↓
          </div>
          <div className="flex h-60 items-center justify-center bg-black px-6 text-center text-sm text-zinc-400">
            Auto-inverts cleanly across dark bands via mix-blend-difference
          </div>
          <div className="flex h-56 items-center justify-center bg-white px-6 text-center text-sm text-zinc-500">
            Scroll back up to reveal the hidden bar ↑
          </div>
        </div>
      </div>
    );
  }

  return headerContent;
}

export default ShutterNav;
