import Link from "next/link";
import { components } from "../lib/components";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-bg">
      <div className="flex w-full flex-col items-center justify-between gap-3 px-4 py-6 text-[13px] text-fg-muted sm:flex-row sm:px-6">
        <p>
          Glyder UI — {components.length} animated React components built with
          Motion and GSAP.
        </p>
        <div className="flex items-center gap-4">
          <Link href="/components" className="transition-colors hover:text-fg">
            Components
          </Link>
          <span>Native scrolling · Reduced motion respected</span>
        </div>
      </div>
    </footer>
  );
}
