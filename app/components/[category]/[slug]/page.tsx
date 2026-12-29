import { readFileSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { categoryMeta, components } from "../../../../lib/components";
import { ComponentWorkbench } from "../../../../components/component-workbench";
import { CodeBlock } from "../../../../components/code-block";
import { InstallTabs } from "../../../../components/install-tabs";

export function generateStaticParams() {
  return components.map((c) => ({ category: c.category, slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const item = components.find(
    (c) => c.slug === slug && c.category === category
  );
  if (!item) return { title: "Not found" };
  return {
    title: item.name,
    description: item.description,
  };
}

export default async function ComponentDetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const item = components.find(
    (c) => c.slug === slug && c.category === category
  );
  if (!item) notFound();

  const code = readFileSync(
    join(process.cwd(), "components/ui", item.category, `${slug}.tsx`),
    "utf8"
  );
  const meta = categoryMeta[item.category] ?? {
    label: item.category,
    description: "",
  };
  const shadcnCmd = `npx shadcn@latest add http://localhost:3000/r/${item.slug}.json`;
  const depsCmd =
    item.dependencies.length > 0
      ? `npm install ${item.dependencies.join(" ")}`
      : undefined;

  return (
    <article className="min-w-0 max-w-4xl space-y-10">
      {/* Header & Breadcrumb */}
      <header>
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-fg-muted"
        >
          <Link href="/" className="hover:text-fg">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          <Link
            href={`/components/${item.category}`}
            className="capitalize hover:text-fg"
          >
            {meta.label}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          <span className="text-fg">{item.name}</span>
        </nav>

        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            {item.name}
          </h1>
          <span className="rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-xs font-medium text-accent">
            {item.engine ?? (item.motion ? "Motion" : "CSS")}
          </span>
        </div>
        <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-fg-muted">
          {item.description}
        </p>
      </header>

      {/* Preview / Code Workbench */}
      <ComponentWorkbench
        preview={item.view}
        codeNode={
          <CodeBlock
            code={code}
            lang="tsx"
            title={`components/ui/${item.category}/${item.slug}.tsx`}
            embedded
          />
        }
      />

      {/* Installation */}
      <section aria-labelledby="install-heading" className="space-y-3">
        <h2
          id="install-heading"
          className="text-xl font-bold tracking-tight"
        >
          Installation
        </h2>
        <InstallTabs shadcnCmd={shadcnCmd} depsCmd={depsCmd} />
      </section>

      {/* Dependencies */}
      <section aria-labelledby="deps-heading" className="space-y-3">
        <h2 id="deps-heading" className="text-xl font-bold tracking-tight">
          Dependencies
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          {item.dependencies.length > 0 ? (
            item.dependencies.map((dep) => (
              <span
                key={dep}
                className="inline-flex items-center rounded-lg border border-accent-border bg-accent-soft px-3 py-1 font-mono text-xs font-medium text-accent"
              >
                {dep}
              </span>
            ))
          ) : (
            <span className="inline-flex items-center rounded-lg border border-border bg-surface-subtle px-3 py-1 text-xs font-medium text-fg-muted">
              None — pure React & CSS
            </span>
          )}
        </div>
      </section>

      {/* Optional CSS Note */}
      {item.cssNote && (
        <section aria-labelledby="css-heading" className="space-y-3">
          <h2 id="css-heading" className="text-xl font-bold tracking-tight">
            Required CSS
          </h2>
          <p className="text-sm text-fg-muted">
            Add these rules to your global stylesheet so the marquee loops
            smoothly and pauses for reduced motion.
          </p>
          <CodeBlock code={item.cssNote} lang="css" title="app/globals.css" />
        </section>
      )}

      {/* Usage Example */}
      <section aria-labelledby="usage-heading" className="space-y-3">
        <h2 id="usage-heading" className="text-xl font-bold tracking-tight">
          Usage
        </h2>
        <CodeBlock code={item.usage} lang="tsx" title="Example" />
      </section>

      {/* Props Table */}
      <section aria-labelledby="props-heading" className="space-y-3">
        <h2 id="props-heading" className="text-xl font-bold tracking-tight">
          Props
        </h2>
        {item.props.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border bg-surface p-4 text-sm text-fg-muted">
            This component takes no required props — drop it straight into your layout.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-border bg-surface">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-surface-subtle/60 text-xs font-semibold uppercase tracking-wider text-fg-muted">
                  <th className="px-4 py-3">Prop</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Default</th>
                  <th className="px-4 py-3">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {item.props.map((prop) => (
                  <tr key={prop.name} className="align-top">
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs font-semibold text-accent">
                      {prop.name}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-fg">
                      {prop.type}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-fg-muted">
                      {prop.defaultValue ?? "—"}
                    </td>
                    <td className="px-4 py-3 text-sm leading-relaxed text-fg-muted">
                      {prop.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </article>
  );
}
