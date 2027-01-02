"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CaretDown, MagnifyingGlass } from "@phosphor-icons/react";
import { components, getCategories } from "../lib/components";

gsap.registerPlugin(useGSAP);

interface DocsSidebarProps {
  onNavigate?: () => void;
}

export function DocsSidebar({ onNavigate }: DocsSidebarProps) {
  const pathname = usePathname();
  const categories = useMemo(() => getCategories(), []);
  const [filter, setFilter] = useState("");

  // Extract active category from `/components/[category]` or `/components/[category]/[slug]`
  const activeCategory = useMemo(() => {
    const parts = pathname.split("/").filter(Boolean);
    return parts[0] === "components" && parts[1] ? parts[1] : null;
  }, [pathname]);

  // Keep current category open by default; allow user to toggle any section
  const [openMap, setOpenMap] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const cat of categories) {
      initial[cat.slug] =
        activeCategory ? cat.slug === activeCategory : cat.slug === categories[0]?.slug;
    }
    return initial;
  });

  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  const query = filter.trim().toLowerCase();

  const visibleSections = useMemo(() => {
    return categories
      .map((cat) => {
        const items = components.filter((c) => {
          if (c.category !== cat.slug) return false;
          if (!query) return true;
          return `${c.name} ${c.category} ${c.engine ?? ""}`
            .toLowerCase()
            .includes(query);
        });
        return { ...cat, items };
      })
      .filter((section) => (query ? section.items.length > 0 : true));
  }, [categories, query]);

  const toggleCategory = (slug: string) => {
    setOpenMap((prev) => ({
      ...prev,
      [slug]: !prev[slug],
    }));
  };

  // Single GSAP sliding active indicator
  useGSAP(
    () => {
      const nav = navRef.current;
      const indicator = indicatorRef.current;
      if (!nav || !indicator) return;

      const activeEl = nav.querySelector<HTMLElement>('[data-active="true"]');
      if (!activeEl) {
        gsap.set(indicator, { opacity: 0 });
        return;
      }

      const navRect = nav.getBoundingClientRect();
      const elRect = activeEl.getBoundingClientRect();
      const targetY = elRect.top - navRect.top;
      const targetH = elRect.height;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(indicator, { y: targetY, height: targetH, opacity: 1 });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(indicator, {
          y: targetY,
          height: targetH,
          opacity: 1,
          duration: 0.35,
          ease: "power3.out",
        });
      });

      return () => mm.revert();
    },
    { scope: navRef, dependencies: [pathname, query, openMap] }
  );

  const allActive = pathname === "/components";

  return (
    <div className="flex h-full flex-col">
      {/* Filter field */}
      <div className="relative mb-4 shrink-0">
        <MagnifyingGlass
          className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-fg-muted"
          aria-hidden
        />
        <input
          type="search"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter components..."
          aria-label="Filter sidebar components"
          className="h-9 w-full rounded-lg border border-border bg-surface pl-8 pr-3 text-[13px] text-fg placeholder:text-fg-muted transition-colors hover:border-border-strong focus:border-accent focus:outline-none"
        />
      </div>

      {/* Scrollable category tree */}
      <nav
        ref={navRef}
        aria-label="Component sections"
        className="relative flex-1 space-y-2 overflow-y-auto pb-8 pr-1"
      >
        {/* Single sliding active indicator bar */}
        <span
          ref={indicatorRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 z-10 w-[2px] rounded-full bg-accent opacity-0"
        />

        <Link
          href="/components"
          onClick={onNavigate}
          data-active={allActive ? "true" : undefined}
          aria-current={allActive ? "page" : undefined}
          className={`flex items-center justify-between rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${
            allActive
              ? "bg-accent-soft text-accent"
              : "text-fg hover:bg-surface-subtle"
          }`}
        >
          <span>All components</span>
          <span className="text-xs tabular-nums text-fg-muted">
            {components.length}
          </span>
        </Link>

        {visibleSections.length === 0 ? (
          <p className="px-3 py-6 text-center text-[13px] text-fg-muted">
            No matches found.
          </p>
        ) : (
          visibleSections.map((cat) => {
            const isOpen = query ? true : Boolean(openMap[cat.slug]);
            const categoryHref = `/components/${cat.slug}`;
            const categoryActive = pathname === categoryHref;

            return (
              <div key={cat.slug} className="pt-2">
                <div className="flex items-center justify-between gap-1">
                  <button
                    type="button"
                    onClick={() => toggleCategory(cat.slug)}
                    aria-expanded={isOpen}
                    className={`flex min-w-0 flex-1 items-center gap-1.5 rounded-lg px-2 py-1.5 text-left text-[13px] font-semibold transition-colors hover:bg-surface-subtle ${
                      categoryActive ? "text-accent" : "text-fg"
                    }`}
                  >
                    <CaretDown
                      className={`h-3.5 w-3.5 shrink-0 text-fg-muted transition-transform duration-200 motion-reduce:transition-none ${
                        isOpen ? "rotate-0" : "-rotate-90"
                      }`}
                      aria-hidden
                    />
                    <span className="truncate">{cat.label}</span>
                  </button>
                  <Link
                    href={categoryHref}
                    onClick={onNavigate}
                    data-active={categoryActive ? "true" : undefined}
                    className={`rounded-md px-2 py-0.5 text-[12px] tabular-nums transition-colors ${
                      categoryActive
                        ? "bg-accent-soft font-medium text-accent"
                        : "text-fg-muted hover:text-fg"
                    }`}
                  >
                    {cat.count}
                  </Link>
                </div>

                {isOpen && (
                  <ul className="ml-3 mt-1 space-y-0.5 border-l border-border pl-2">
                    {cat.items.map((item) => {
                      const href = `/components/${item.category}/${item.slug}`;
                      const active = pathname === href;
                      return (
                        <li key={item.slug}>
                          <Link
                            href={href}
                            onClick={onNavigate}
                            data-active={active ? "true" : undefined}
                            aria-current={active ? "page" : undefined}
                            className={`block truncate rounded-lg px-2.5 py-1.5 text-[13px] transition-colors ${
                              active
                                ? "bg-accent-soft font-medium text-accent"
                                : "text-fg-muted hover:bg-surface-subtle hover:text-fg"
                            }`}
                          >
                            {item.name}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })
        )}
      </nav>
    </div>
  );
}
