"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, MagnifyingGlass } from "@phosphor-icons/react";
import { components } from "../lib/components";

export function Gallery({ category }: { category?: string }) {
  const [query, setQuery] = useState("");
  const found = components.filter(
    (c) =>
      (!category || c.category === category) &&
      `${c.name} ${c.category} ${c.description}`
        .toLowerCase()
        .includes(query.trim().toLowerCase())
  );

  return (
    <div>
      {!category && (
        <div className="relative mb-8">
          <MagnifyingGlass
            className="pointer-events-none absolute left-5 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter components"
            aria-label="Filter components"
            className="w-full rounded-full border border-border bg-surface py-3.5 pl-12 pr-28 text-sm text-fg shadow-[inset_0_1px_0_rgb(255_255_255/0.08)] transition-colors placeholder:text-fg-muted hover:border-border-strong focus:border-accent"
          />
          <span
            role="status"
            className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-xs tabular-nums text-fg-muted"
          >
            {found.length} of {components.length}
          </span>
        </div>
      )}

      {found.length === 0 ? (
        <p className="rounded-[1.75rem] border border-dashed border-border bg-surface p-12 text-center text-sm text-fg-muted">
          No components match your search. Try a name or category.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {found.map((c) => (
            <article
              key={c.slug}
              className="group flex min-w-0 flex-col rounded-[1.75rem] border border-border bg-surface p-2 transition-[border-color,box-shadow] duration-300 hover:border-accent-border hover:shadow-[0_24px_48px_-28px_var(--color-accent)]"
            >
              <div
                className="relative grid h-60 place-items-center overflow-hidden overscroll-contain rounded-[1.25rem] bg-bg p-5"
                style={{
                  backgroundImage:
                    "radial-gradient(color-mix(in srgb, var(--border-strong) 50%, transparent) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
              >
                {c.view}
              </div>

              <div className="flex flex-1 flex-col justify-between px-4 pb-3 pt-5">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <Link
                      href={`/components/${c.category}/${c.slug}`}
                      className="text-lg font-semibold tracking-[-0.03em] text-fg group-hover:text-accent"
                    >
                      {c.name}
                    </Link>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-fg-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent motion-reduce:transition-none"
                      aria-hidden
                    />
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-fg-muted">
                    {c.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 text-xs text-fg-muted">
                  <span className="rounded-full border border-border px-2.5 py-0.5 capitalize">
                    {c.category}
                  </span>
                  <span>{c.engine ?? (c.motion ? "Motion" : "CSS")}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}