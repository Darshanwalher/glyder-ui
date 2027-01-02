import Link from "next/link";
import { CaretRight } from "@phosphor-icons/react/dist/ssr";
import { Gallery } from "../../components/gallery";
import { components } from "../../lib/components";

export const metadata = {
  title: "Components",
  description:
    "Browse every animated React component in Glyder UI built with Motion, GSAP, and Tailwind CSS.",
};

export default function ComponentsIndexPage() {
  return (
    <div className="min-w-0">
      <nav
        aria-label="Breadcrumb"
        className="mb-3 flex items-center gap-1.5 text-[13px] text-fg-muted"
      >
        <Link href="/" className="transition-colors hover:text-fg">
          Home
        </Link>
        <CaretRight className="h-3.5 w-3.5 opacity-60" aria-hidden />
        <span className="font-medium text-fg">Components</span>
      </nav>

      <header className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[32px] font-semibold leading-tight tracking-tight sm:text-[40px]">
            All components
          </h1>
          <p className="mt-1.5 max-w-xl text-[15px] text-fg-muted">
            Preview live, copy the source, or install directly via the shadcn
            CLI.
          </p>
        </div>
        <span className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[12px] text-fg-muted">
          {components.length} total
        </span>
      </header>

      <Gallery />
    </div>
  );
}
