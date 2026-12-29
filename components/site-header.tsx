"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { BrandMark } from "./brand-mark";
import { SearchCommand } from "./search-command";
import { ThemeToggle } from "./theme-toggle";

interface SiteHeaderProps {
  onMenuClick?: () => void;
  showMenuButton?: boolean;
}

export function SiteHeader({ onMenuClick, showMenuButton = false }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-border bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          {showMenuButton && (
            <button
              type="button"
              onClick={onMenuClick}
              aria-label="Open navigation menu"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-fg-muted transition-colors hover:border-border-strong hover:text-fg lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden />
            </button>
          )}
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded-lg text-[15px] font-bold tracking-tight text-fg"
          >
            <BrandMark />
            <span>Motion Kit</span>
          </Link>
          <nav
            aria-label="Primary"
            className="ml-4 hidden items-center gap-1 md:flex"
          >
            <Link
              href="/components/navbar"
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-fg-muted transition-colors hover:bg-surface-subtle hover:text-fg"
            >
              Components
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <SearchCommand />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
