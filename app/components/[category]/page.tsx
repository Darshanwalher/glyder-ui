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
        className="mb-3 flex items-center gap-1.5 text-[13px] text-fg-muted"
      >
        <Link href="/" className="transition-colors hover:text-fg">
          Home
        </Link>
        <CaretRight className="h-3.5 w-3.5 opacity-60" aria-hidden />
        <Link href="/components" className="transition-colors hover:text-fg">
          Components
        </Link>
        <CaretRight className="h-3.5 w-3.5 opacity-60" aria-hidden />
        <span className="font-medium capitalize text-fg">{meta.label}</span>
      </nav>

      <header className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-border pb-5">
        <div>
          <h1 className="text-[32px] font-semibold leading-tight tracking-tight sm:text-[40px]">
            {meta.label}
          </h1>
          {meta.description && (
            <p className="mt-1.5 max-w-xl text-[15px] text-fg-muted">
              {meta.description}
            </p>
          )}
        </div>
        <span className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[12px] text-fg-muted">
          {count} {count === 1 ? "component" : "components"}
        </span>
      </header>

      <Gallery category={category} />
    </div>
  );
}
