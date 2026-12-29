"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { components, getCategories } from "../lib/components";

interface DocsSidebarProps {
  onNavigate?: () => void;
}

export function DocsSidebar({ onNavigate }: DocsSidebarProps) {
  const pathname = usePathname();
  const categories = getCategories();
  const allActive = pathname === "/components";

  return (
    <nav aria-label="Component sections" className="space-y-8 pb-10">
      <Link
        href="/components"
        onClick={onNavigate}
        aria-current={allActive ? "page" : undefined}
        className={`flex items-center justify-between rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${
          allActive
            ? "border-accent-border bg-accent-soft text-accent shadow-[inset_0_1px_0_rgb(255_255_255/0.2)]"
            : "border-border bg-surface text-fg hover:border-border-strong"
        }`}
      >
        <span>All components</span>
        <span className="text-xs font-normal tabular-nums">{components.length}</span>
      </Link>

      {categories.map((cat) => {
        const items = components.filter((c) => c.category === cat.slug);
        const categoryHref = `/components/${cat.slug}`;
        const categoryActive = pathname === categoryHref;

        return (
          <div key={cat.slug}>
            <Link
              href={categoryHref}
              onClick={onNavigate}
              aria-current={categoryActive ? "page" : undefined}
              className={`group flex items-baseline justify-between gap-3 px-2 text-lg font-semibold tracking-[-0.03em] transition-colors hover:text-accent ${
                categoryActive ? "text-accent" : "text-fg"
              }`}
            >
              <span>{cat.label}</span>
              <span className="text-xs font-normal tracking-normal tabular-nums text-fg-muted">
                {cat.count}
              </span>
            </Link>

            <ul className="ml-2 mt-2 border-l border-border">
              {items.map((item) => {
                const href = `/components/${item.category}/${item.slug}`;
                const active = pathname === href;

                return (
                  <li key={item.slug}>
                    <Link
                      href={href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={`relative -ml-px block border-l py-1.5 pl-4 pr-2 text-sm transition-[color,border-color,padding] duration-200 motion-reduce:transition-none ${
                        active
                          ? "border-accent bg-gradient-to-r from-accent-soft to-transparent font-semibold text-accent"
                          : "border-transparent text-fg-muted hover:border-border-strong hover:pl-5 hover:text-fg"
                      }`}
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}