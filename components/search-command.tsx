"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, MagnifyingGlass, X } from "@phosphor-icons/react";
import { components } from "../lib/components";
import { useFocusTrap } from "./use-focus-trap";

export function SearchCommand() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [shortcutLabel, setShortcutLabel] = useState("Ctrl K");
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useFocusTrap(dialogRef, open);

  useEffect(() => {
    const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.userAgent);
    setShortcutLabel(isMac ? "⌘K" : "Ctrl K");
  }, []);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return components;
    return components.filter((c) =>
      `${c.name} ${c.category} ${c.slug} ${c.description}`
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      setQuery("");
    }
  }, [open]);

  const navigate = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) =>
        matches.length ? (prev + 1) % matches.length : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        matches.length ? (prev - 1 + matches.length) % matches.length : 0
      );
    } else if (e.key === "Enter" && matches[activeIndex]) {
      e.preventDefault();
      const target = matches[activeIndex];
      navigate(`/components/${target.category}/${target.slug}`);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search components"
        className="inline-flex h-8 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-border bg-surface px-2.5 text-[13px] text-fg-muted transition-colors hover:border-border-strong hover:text-fg sm:w-64 sm:justify-between md:w-72"
      >
        <span className="inline-flex items-center gap-2 whitespace-nowrap">
          <MagnifyingGlass className="h-4 w-4 shrink-0" aria-hidden />
          <span className="hidden sm:inline">Search components...</span>
        </span>
        <kbd className="hidden shrink-0 whitespace-nowrap rounded border border-border bg-surface-subtle px-1.5 py-0.5 font-mono text-[11px] text-fg-muted sm:inline">
          {shortcutLabel}
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-20 backdrop-blur-[2px] sm:pt-28"
          role="dialog"
          aria-modal="true"
          aria-label="Search components"
          onClick={() => setOpen(false)}
        >
          <div
            ref={dialogRef}
            className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-surface shadow-[var(--shadow)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <MagnifyingGlass className="h-4 w-4 shrink-0 text-fg-muted" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Search components by name or category..."
                aria-label="Search components"
                className="w-full bg-transparent text-sm text-fg placeholder:text-fg-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close search"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-surface-subtle hover:text-fg"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {matches.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-fg-muted">
                  No components match &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <ul
                  role="listbox"
                  aria-label="Component results"
                  className="space-y-0.5"
                >
                  {matches.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <li key={item.slug} role="option" aria-selected={isActive}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() =>
                            navigate(`/components/${item.category}/${item.slug}`)
                          }
                          className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                            isActive
                              ? "bg-accent-soft text-fg"
                              : "text-fg hover:bg-surface-subtle"
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold">
                              {item.name}
                            </p>
                            <p className="truncate text-xs capitalize text-fg-muted">
                              {item.category}
                            </p>
                          </div>
                          <ArrowRight
                            className={`h-4 w-4 shrink-0 transition-opacity ${
                              isActive ? "text-accent opacity-100" : "opacity-0"
                            }`}
                            aria-hidden
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-border bg-surface-subtle/60 px-4 py-2 text-[11px] text-fg-muted">
              <span>↑↓ navigate · Enter open</span>
              <span>Esc close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
