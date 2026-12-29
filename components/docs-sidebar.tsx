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

  return (
    <nav aria-label="Component sections" className="space-y-6 pb-8">
      {categories.map((cat) => {
        const items = components.filter((c) => c.category === cat.slug);
        const isCategoryActive = pathname === `/components/${cat.slug}`;

        return (
          <div key={cat.slug}>
            <Link
              href={`/components/${cat.slug}`}
              onClick={onNavigate}
              className={`mb-1.5 flex items-center justify-between rounded-md px-2.5 py-1 text-xs font-semibold uppercase tracking-wider transition-colors ${
                isCategoryActive
                  ? "text-accent"
                  : "text-fg-muted hover:text-fg"
              }`}
            >
              <span>{cat.label}</span>
              <span className="font-mono text-[11px] font-normal opacity-75">
                {cat.count}
              </span>
            </Link>
            <ul className="space-y-0.5">
              {items.map((item) => {
                const href = `/components/${item.category}/${item.slug}`;
                const active = pathname === href;
                return (
                  <li key={item.slug}>
                    <Link
                      href={href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded-lg px-2.5 py-1.5 text-sm transition-colors ${
                        active
                          ? "bg-accent-soft font-semibold text-accent"
                          : "text-fg-muted hover:bg-surface-subtle hover:text-fg"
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
