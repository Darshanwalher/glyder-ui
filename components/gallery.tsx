"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MagnifyingGlass } from "@phosphor-icons/react";
import { components, getCategories } from "../lib/components";
import { LazyPreview } from "./lazy-preview";

export function Gallery({ category }: { category?: string }) {
  const [query, setQuery] = useState("");
  const categories = useMemo(() => getCategories(), []);

  const found = components.filter(
    (c) =>
      (!category || c.category === category) &&
      `${c.name} ${c.category} ${c.engine ?? ""} ${c.description}`
        .toLowerCase()
        .includes(query.trim().toLowerCase())
  );

  return (
    <div>
      {/* Sticky category chips + filter field */}
      {!category && (
        <div className="sticky top-14 z-20 -mx-4 mb-6 border-b border-border bg-bg/92 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              <Link
                href="/components"
                aria-current="page"
                className="rounded-lg bg-accent px-2.5 py-1 text-[13px] font-medium text-accent-fg"
              >
                All ({components.length})
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/components/${cat.slug}`}
                  className="rounded-lg border border-border bg-surface px-2.5 py-1 text-[13px] font-medium text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
                >
                  {cat.label} ({cat.count})
                </Link>
              ))}
            </div>

            <div className="relative w-full md:w-64">
              <MagnifyingGlass
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-fg-muted"
                aria-hidden
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter components..."
                aria-label="Filter components"
                className="h-9 w-full rounded-lg border border-border bg-surface pl-8 pr-14 text-[13px] text-fg placeholder:text-fg-muted transition-colors hover:border-border-strong focus:border-accent focus:outline-none"
              />
              <span
                role="status"
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[12px] tabular-nums text-fg-muted"
              >
                {found.length}
              </span>
            </div>
          </div>
        </div>
      )}

      {found.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border bg-surface p-10 text-center text-[15px] text-fg-muted">
          No components match your filter. Try a different name or section.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {found.map((c) => (
            <article
              key={c.slug}
              className="group flex min-w-0 flex-col rounded-xl border border-border bg-surface transition-[transform,border-color] duration-250 ease-out hover:-translate-y-0.5 hover:border-border-strong motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <LazyPreview label={c.name}>{c.view}</LazyPreview>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      href={`/components/${c.category}/${c.slug}`}
                      className="truncate text-[16px] font-semibold tracking-tight text-fg transition-colors group-hover:text-accent"
                    >
                      {c.name}
                    </Link>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-fg-muted transition-colors group-hover:text-accent"
                      aria-hidden
                    />
                  </div>
                  <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-fg-muted">
                    {c.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 text-[12px] text-fg-muted">
                  <span className="rounded-md border border-border bg-surface-subtle px-2 py-0.5 capitalize">
                    {c.category}
                  </span>
                  <span className="font-mono">
                    {c.engine ?? (c.motion ? "Motion" : "CSS")}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
