"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "@phosphor-icons/react";
import { SiteHeader } from "./site-header";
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
    <div className="min-h-screen bg-bg text-fg">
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
            className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col border-r border-border bg-bg p-5 shadow-2xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <span className="text-sm font-bold tracking-tight">Browse</span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-fg-muted hover:text-fg"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <DocsSidebar onNavigate={() => setDrawerOpen(false)} />
            </div>
          </aside>
        </div>
      )}

      <div className="flex w-full gap-8 px-4 sm:px-6 lg:gap-10 lg:px-8">
        <aside className="hidden w-56 shrink-0 border-r border-border lg:block">
          <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto py-8 pr-5">
            <DocsSidebar />
          </div>
        </aside>

        <main
          id="main-content"
          className="min-w-0 flex-1 py-8 sm:py-10 lg:py-12"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
