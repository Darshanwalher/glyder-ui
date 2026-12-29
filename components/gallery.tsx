"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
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
        <div className="relative mb-6">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted"
            aria-hidden
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter components..."
            aria-label="Filter components"
            className="w-full rounded-xl border border-border bg-surface py-2.5 pl-10 pr-4 text-sm text-fg placeholder:text-fg-muted focus:border-accent"
          />
        </div>
      )}

      {found.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border bg-surface p-8 text-center text-sm text-fg-muted">
          No matching components found.
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {found.map((c) => (
            <article
              key={c.slug}
              className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-accent-border"
            >
              <div
                className="grid h-52 place-items-center overflow-hidden border-b border-border p-5"
                style={{
                  backgroundImage:
                    "radial-gradient(color-mix(in srgb, var(--border-strong) 50%, transparent) 1px, transparent 1px)",
                  backgroundSize: "16px 16px",
                }}
              >
                {c.view}
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/components/${c.category}/${c.slug}`}
                      className="text-base font-bold tracking-tight text-fg group-hover:text-accent"
                    >
                      {c.name}
                    </Link>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-fg-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden
                    />
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                    {c.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="rounded-md bg-surface-subtle px-2 py-0.5 text-xs font-medium capitalize text-fg-muted">
                    {c.category}
                  </span>
                  <span className="font-mono text-[11px] text-fg-muted">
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
