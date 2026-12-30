import Link from "next/link";
import { CaretRight } from "@phosphor-icons/react/dist/ssr";
import { Gallery } from "../../../components/gallery";
import { categoryMeta, components } from "../../../lib/components";

export function generateStaticParams() {
  return [...new Set(components.map((c) => c.category))].map((category) => ({
    category,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const meta = categoryMeta[category];
  return { title: meta?.label ?? category };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const meta = categoryMeta[category] ?? {
    label: category,
    description: "",
  };
  const count = components.filter((c) => c.category === category).length;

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
        <Link href="/components" className="hover:text-fg">
          Components
        </Link>
        <CaretRight className="h-3.5 w-3.5" aria-hidden />
        <span className="capitalize text-fg">{meta.label}</span>
      </nav>

      <header className="mb-8 flex flex-wrap items-end justify-between gap-3 border-b border-border pb-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            {meta.label}
          </h1>
          {meta.description && (
            <p className="mt-2 max-w-xl text-sm text-fg-muted sm:text-base">
              {meta.description}
            </p>
          )}
        </div>
        <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-fg-muted">
          {count} {count === 1 ? "component" : "components"}
        </span>
      </header>

      <Gallery category={category} />
    </div>
  );
}
