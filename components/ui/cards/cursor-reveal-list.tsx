"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export interface RevealListItem {
  title: string;
  meta: string;
  accentLabel: string;
  gradient: string;
}

const defaultItems: RevealListItem[] = [
  {
    title: "Design Systems",
    meta: "Tokens · Components · Docs",
    accentLabel: "01",
    gradient: "from-[#2b3bd6] to-[#14163a]",
  },
  {
    title: "Motion Direction",
    meta: "Springs · Scroll · Choreography",
    accentLabel: "02",
    gradient: "from-[#1e2445] to-[#2b3bd6]",
  },
  {
    title: "Interactive Prototypes",
    meta: "Next.js · GSAP · Motion",
    accentLabel: "03",
    gradient: "from-[#0f172a] to-[#2b3bd6]",
  },
];

export function CursorRevealList({
  items = defaultItems,
}: {
  items?: RevealListItem[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const xTo = useRef<gsap.QuickToFunc | null>(null);
  const yTo = useRef<gsap.QuickToFunc | null>(null);

  useGSAP(
    () => {
      const preview = previewRef.current;
      if (!preview) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        xTo.current = null;
        yTo.current = null;
        gsap.set(preview, { clearProps: "transform" });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        xTo.current = gsap.quickTo(preview, "x", {
          duration: 0.35,
          ease: "power3.out",
        });
        yTo.current = gsap.quickTo(preview, "y", {
          duration: 0.35,
          ease: "power3.out",
        });
      });

      return () => {
        xTo.current = null;
        yTo.current = null;
        mm.revert();
      };
    },
    { scope: containerRef }
  );

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current || !xTo.current || !yTo.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    xTo.current(e.clientX - rect.left - 76);
    yTo.current(e.clientY - rect.top - 48);
  };

  const activeItem = active !== null ? items[active] : null;

  return (
    <div
      ref={containerRef}
      onPointerMove={handleMove}
      onPointerLeave={() => setActive(null)}
      className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
    >
      {/* Floating GSAP preview badge */}
      <div
        ref={previewRef}
        aria-hidden
        className={`pointer-events-none absolute left-0 top-0 z-10 flex h-24 w-38 flex-col justify-between rounded-xl bg-gradient-to-br p-3 text-white shadow-xl transition-opacity duration-200 ${
          activeItem ? `${activeItem.gradient} opacity-100` : "opacity-0"
        }`}
      >
        <span className="font-mono text-[10px] uppercase tracking-widest opacity-80">
          {activeItem?.accentLabel}
        </span>
        <span className="text-sm font-bold leading-tight">
          {activeItem?.title}
        </span>
      </div>

      <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {items.map((item, i) => {
          const isCurrent = active === i;
          return (
            <li key={item.title}>
              <button
                type="button"
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/60"
              >
                <div>
                  <p
                    className={`text-base font-bold tracking-tight transition-colors sm:text-lg ${
                      isCurrent
                        ? "text-[#2b3bd6] dark:text-[#8b98ff]"
                        : "text-zinc-950 dark:text-zinc-50"
                    }`}
                  >
                    {item.title}
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    {item.meta}
                  </p>
                </div>
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {item.accentLabel}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
