"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { List } from "@phosphor-icons/react";
import { BrandMark } from "./brand-mark";
import { SearchCommand } from "./search-command";
import { ThemeToggle } from "./theme-toggle";

interface SiteHeaderProps {
  onMenuClick?: () => void;
  showMenuButton?: boolean;
}

export function SiteHeader({
  onMenuClick,
  showMenuButton = false,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const inComponents = pathname.startsWith("/components");

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-border bg-bg/90 backdrop-blur-md">
      <div className="grid h-full w-full grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 sm:px-6">
        {/* Left: menu trigger (mobile), logo, Components link */}
        <div className="flex min-w-0 items-center gap-3">
          {showMenuButton && (
            <button
              type="button"
              onClick={onMenuClick}
              aria-label="Open navigation menu"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-fg-muted transition-colors hover:border-border-strong hover:text-fg lg:hidden"
            >
              <List className="h-4 w-4" aria-hidden />
            </button>
          )}
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg text-[15px] font-semibold tracking-tight text-fg"
          >
            <BrandMark />
            <span className="hidden sm:inline">Glyder UI</span>
          </Link>
          <nav
            aria-label="Primary"
            className="ml-2 hidden items-center md:flex"
          >
            <Link
              href="/components"
              aria-current={inComponents ? "page" : undefined}
              className={`rounded-lg px-2.5 py-1 text-[13px] font-medium transition-colors ${
                inComponents
                  ? "text-accent"
                  : "text-fg-muted hover:text-fg"
              }`}
            >
              Components
            </Link>
          </nav>
        </div>

        {/* Center: Search */}
        <div className="flex items-center justify-center">
          <SearchCommand />
        </div>

        {/* Right: Theme toggle */}
        <div className="flex items-center justify-end gap-2">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
