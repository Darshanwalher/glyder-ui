"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "@phosphor-icons/react";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { DocsSidebar } from "./docs-sidebar";
import { useFocusTrap } from "./use-focus-trap";

export function DocsShell({ children }: { children: React.ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useFocusTrap(drawerRef, drawerOpen);

  useEffect(() => {
    if (!drawerOpen) return;
    requestAnimationFrame(() => closeBtnRef.current?.focus());
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  return (
    <div className="flex min-h-screen flex-col bg-bg text-fg">
      <SiteHeader showMenuButton onMenuClick={() => setDrawerOpen(true)} />

      {/* Mobile sidebar drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Component navigation"
        >
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            onClick={() => setDrawerOpen(false)}
          />
          <aside
            ref={drawerRef}
            className="relative z-10 flex h-full w-[260px] max-w-[85vw] flex-col border-r border-border bg-bg p-4 shadow-[var(--shadow)]"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="text-[13px] font-semibold tracking-tight text-fg">
                Components
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>
            <div className="min-h-0 flex-1">
              <DocsSidebar onNavigate={() => setDrawerOpen(false)} />
            </div>
          </aside>
        </div>
      )}

      <div className="flex w-full flex-1 gap-8 px-4 sm:px-6 lg:gap-10">
        <aside className="hidden w-[260px] shrink-0 border-r border-border lg:block">
          <div className="sticky top-14 h-[calc(100vh-3.5rem)] py-6 pr-4">
            <DocsSidebar />
          </div>
        </aside>

        <main
          id="main-content"
          className="min-w-0 flex-1 py-6 sm:py-8"
        >
          {children}
        </main>
      </div>

      <SiteFooter />
    </div>
  );
}
