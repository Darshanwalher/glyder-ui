import Link from "next/link";
import { CaretRight } from "@phosphor-icons/react/dist/ssr";
import { Gallery } from "../../components/gallery";
import { components, getCategories } from "../../lib/components";

export const metadata = {
  title: "Components",
  description:
    "Browse every animated React component in Glyder UI built with Motion, GSAP, and Tailwind CSS.",
};

export default function ComponentsIndexPage() {
  const categories = getCategories();

  return (
    <div className="min-w-0">
      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex items-center gap-1.5 text-xs text-fg-muted"
      >
        <Link href="/" className="hover:text-fg">
          Home
        </Link>
        <CaretRight className="h-3.5 w-3.5" aria-hidden />
        <span className="text-fg">Components</span>
      </nav>

      <header className="mb-6 border-b border-border pb-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              All components
            </h1>
            <p className="mt-2 max-w-xl text-sm text-fg-muted sm:text-base">
              Preview live, copy the source, or install directly via the shadcn
              CLI.
            </p>
          </div>
          <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-fg-muted">
            {components.length} components
          </span>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/components/${cat.slug}`}
              className="rounded-lg border border-border bg-surface px-3 py-1 text-xs font-medium text-fg-muted transition-colors hover:border-accent-border hover:text-accent"
            >
              {cat.label} ({cat.count})
            </Link>
          ))}
        </div>
      </header>

      <Gallery />
    </div>
  );
}
