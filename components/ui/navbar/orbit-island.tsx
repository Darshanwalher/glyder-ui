"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, List, X } from "@phosphor-icons/react";

gsap.registerPlugin(useGSAP);

export interface OrbitNavLink {
  label: string;
  href: string;
}

export interface OrbitIslandProps {
  brand?: string;
  statusLabel?: string;
  links?: OrbitNavLink[];
  ctaLabel?: string;
  ctaHref?: string;
}

const DEFAULT_LINKS: OrbitNavLink[] = [
  { label: "Overview", href: "#overview" },
  { label: "Work", href: "#work" },
  { label: "Journal", href: "#journal" },
  { label: "Contact", href: "#contact" },
];

export function OrbitIsland({
  brand = "Glyder",
  statusLabel = "Available",
  links = DEFAULT_LINKS,
  ctaLabel = "Book call",
  ctaHref = "#book",
}: OrbitIslandProps) {
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState(links[0]?.href ?? "#overview");
  const rootRef = useRef<HTMLDivElement>(null);
  const linksWrapRef = useRef<HTMLDivElement>(null);
  const mobileWrapRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (linksWrapRef.current) {
          gsap.set(linksWrapRef.current, {
            width: expanded ? "auto" : 0,
            opacity: expanded ? 1 : 0,
          });
        }
        if (mobileWrapRef.current) {
          gsap.set(mobileWrapRef.current, {
            height: expanded ? "auto" : 0,
            opacity: expanded ? 1 : 0,
          });
        }
        if (statusRef.current) {
          gsap.set(statusRef.current, {
            opacity: expanded ? 0 : 1,
            display: expanded ? "none" : "inline-flex",
          });
        }
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (statusRef.current) {
          gsap.to(statusRef.current, {
            opacity: expanded ? 0 : 1,
            width: expanded ? 0 : "auto",
            paddingLeft: expanded ? 0 : 10,
            paddingRight: expanded ? 0 : 10,
            duration: 0.28,
            ease: "power3.out",
          });
        }

        if (linksWrapRef.current) {
          const items = linksWrapRef.current.querySelectorAll("a");
          if (expanded) {
            gsap.to(linksWrapRef.current, {
              width: "auto",
              opacity: 1,
              duration: 0.45,
              ease: "power4.out",
            });
            gsap.fromTo(
              items,
              { y: 8, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                stagger: 0.04,
                duration: 0.35,
                ease: "power3.out",
                delay: 0.05,
              }
            );
          } else {
            gsap.to(linksWrapRef.current, {
              width: 0,
              opacity: 0,
              duration: 0.32,
              ease: "power3.inOut",
            });
          }
        }

        if (mobileWrapRef.current) {
          gsap.to(mobileWrapRef.current, {
            height: expanded ? "auto" : 0,
            opacity: expanded ? 1 : 0,
            duration: 0.35,
            ease: "power3.out",
          });
        }
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [expanded] }
  );

  return (
    <div
      ref={rootRef}
      className="relative flex w-full justify-center py-4"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <nav
        aria-label="Orbit island navigation"
        className="flex flex-col items-center overflow-hidden rounded-[28px] border border-zinc-200/90 bg-white/85 px-3 py-2 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl dark:border-zinc-800/90 dark:bg-zinc-950/85 dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.06)]"
      >
        <div className="flex items-center gap-2.5">
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              setActive(links[0]?.href ?? "#overview");
            }}
            className="inline-flex items-center gap-2 rounded-full py-1 pl-1.5 pr-2 text-sm font-bold tracking-tight text-zinc-950 dark:text-white"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-950 text-[11px] font-bold text-white dark:bg-white dark:text-zinc-950">
              {brand.charAt(0)}
            </span>
            <span>{brand}</span>
          </a>

          <span
            ref={statusRef}
            className="hidden items-center gap-1.5 overflow-hidden whitespace-nowrap rounded-full border border-zinc-200 bg-zinc-100 py-0.5 text-[11px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 sm:inline-flex"
            style={{ paddingLeft: 10, paddingRight: 10 }}
          >
            <span className="relative flex h-1.5 w-1.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-zinc-500 opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-zinc-950 dark:bg-white" />
            </span>
            {statusLabel}
          </span>

          <div
            ref={linksWrapRef}
            className="hidden items-center gap-0.5 overflow-hidden opacity-0 sm:flex"
            style={{ width: 0 }}
          >
            {links.map((link) => {
              const isCurrent = active === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setActive(link.href);
                  }}
                  className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                    isCurrent
                      ? "bg-zinc-100 text-zinc-950 dark:bg-zinc-900 dark:text-white"
                      : "text-zinc-500 hover:bg-zinc-100/70 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900/70 dark:hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <a
            href={ctaHref}
            onClick={(e) => e.preventDefault()}
            className="hidden items-center gap-1 whitespace-nowrap rounded-full bg-zinc-950 px-3.5 py-1.5 text-xs font-semibold text-white transition-transform duration-150 hover:bg-zinc-800 active:scale-[0.97] dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 sm:inline-flex"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-label={expanded ? "Collapse navigation" : "Expand navigation"}
            aria-expanded={expanded}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-zinc-100 text-zinc-800 transition-colors hover:bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 sm:hidden"
          >
            {expanded ? (
              <X className="h-3.5 w-3.5" aria-hidden />
            ) : (
              <List className="h-3.5 w-3.5" aria-hidden />
            )}
          </button>
        </div>

        {/* Mobile expanded stack */}
        <div
          ref={mobileWrapRef}
          className="flex h-0 w-56 flex-col gap-1 overflow-hidden opacity-0 sm:hidden"
        >
          <div className="pt-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  setActive(link.href);
                  setExpanded(false);
                }}
                className="block rounded-xl px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
              >
                {link.label}
              </a>
            ))}
            <a
              href={ctaHref}
              onClick={(e) => {
                e.preventDefault();
                setExpanded(false);
              }}
              className="mt-1 inline-flex w-full items-center justify-center gap-1 rounded-full bg-zinc-950 px-3 py-2 text-xs font-semibold text-white dark:bg-white dark:text-zinc-950"
            >
              {ctaLabel}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default OrbitIsland;
