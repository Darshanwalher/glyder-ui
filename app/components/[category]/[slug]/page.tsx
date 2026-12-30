import { readFileSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CaretRight,
} from "@phosphor-icons/react/dist/ssr";
import { categoryMeta, components } from "../../../../lib/components";
import { SITE_URL } from "../../../../lib/site";
import { ComponentWorkbench } from "../../../../components/component-workbench";
import { CodeBlock } from "../../../../components/code-block";
import { MonacoCodeViewer } from "../../../../components/monaco-code-viewer";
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
  const index = components.findIndex(
    (c) => c.slug === slug && c.category === category
  );
  if (index === -1) notFound();

  const item = components[index];
  const prevItem = index > 0 ? components[index - 1] : null;
  const nextItem = index < components.length - 1 ? components[index + 1] : null;

  const code = readFileSync(
    join(process.cwd(), "components/ui", item.category, `${slug}.tsx`),
    "utf8"
  );
  const meta = categoryMeta[item.category] ?? {
    label: item.category,
    description: "",
  };
  const shadcnCmd = `npx shadcn@latest add ${SITE_URL}/r/${item.slug}.json`;
  const depsCmd =
    item.dependencies.length > 0
      ? `npm install ${item.dependencies.join(" ")}`
      : undefined;

  const tocLinks = [
    { id: "preview", label: "Preview" },
    { id: "installation", label: "Installation" },
    { id: "dependencies", label: "Dependencies" },
    ...(item.cssNote ? [{ id: "required-css", label: "Required CSS" }] : []),
    { id: "usage", label: "Usage" },
    { id: "props", label: "Props" },
  ];

  const engineLabel = item.engine ?? (item.motion ? "Motion" : "CSS");

  return (
    <div className="flex min-w-0 gap-12">
      <article className="min-w-0 flex-1 space-y-12 pb-8">
        {/* Header & Breadcrumb */}
        <header className="space-y-4">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-fg-muted"
          >
            <Link href="/" className="transition-colors hover:text-fg">
              Home
            </Link>
            <CaretRight className="h-3.5 w-3.5 opacity-60" aria-hidden />
            <Link href="/components" className="transition-colors hover:text-fg">
              Components
            </Link>
            <CaretRight className="h-3.5 w-3.5 opacity-60" aria-hidden />
            <Link
              href={`/components/${item.category}`}
              className="capitalize transition-colors hover:text-fg"
            >
              {meta.label}
            </Link>
            <CaretRight className="h-3.5 w-3.5 opacity-60" aria-hidden />
            <span className="font-medium text-fg">{item.name}</span>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
            <div className="min-w-0 max-w-2xl">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.65rem]">
                  {item.name}
                </h1>
                <span className="rounded-full border border-accent-border bg-accent-soft px-3 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-accent">
                  {engineLabel}
                </span>
              </div>
              <p className="mt-3 text-base leading-relaxed text-fg-muted sm:text-[17px]">
                {item.description}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2 text-xs">
              <a
                href="#installation"
                className="rounded-full border border-border bg-surface px-3.5 py-1.5 font-medium text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
              >
                Install
              </a>
              <a
                href="#props"
                className="rounded-full border border-border bg-surface px-3.5 py-1.5 font-medium text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
              >
                Props
              </a>
            </div>
          </div>
        </header>

        {/* Preview / Code Workbench */}
        <div id="preview" className="scroll-mt-24">
          <ComponentWorkbench
            preview={item.view}
            codeNode={
              <MonacoCodeViewer
                code={code}
                language="typescript"
                title={`components/ui/${item.category}/${item.slug}.tsx`}
                height="560px"
              />
            }
          />
        </div>

        {/* Installation & Dependencies Grid */}
        <div className="grid gap-8 lg:grid-cols-12">
          <section
            id="installation"
            aria-labelledby="install-heading"
            className="scroll-mt-24 space-y-3 lg:col-span-8"
          >
            <h2
              id="install-heading"
              className="text-xl font-bold tracking-tight"
            >
              Installation
            </h2>
            <p className="text-sm text-fg-muted">
              Install automatically with the shadcn CLI or copy the component
              source into your project.
            </p>
            <InstallTabs shadcnCmd={shadcnCmd} depsCmd={depsCmd} />
          </section>

          <section
            id="dependencies"
            aria-labelledby="deps-heading"
            className="scroll-mt-24 space-y-3 lg:col-span-4"
          >
            <h2 id="deps-heading" className="text-xl font-bold tracking-tight">
              Dependencies
            </h2>
            <p className="text-sm text-fg-muted">
              Packages required to run this component.
            </p>
            <div className="flex min-h-[76px] flex-wrap content-center items-center gap-2 rounded-xl border border-border bg-surface p-4">
              {item.dependencies.length > 0 ? (
                item.dependencies.map((dep) => (
                  <span
                    key={dep}
                    className="inline-flex items-center rounded-lg border border-accent-border bg-accent-soft px-3 py-1.5 font-mono text-xs font-medium text-accent"
                  >
                    {dep}
                  </span>
                ))
              ) : (
                <span className="inline-flex items-center rounded-lg border border-border bg-surface-subtle px-3 py-1.5 text-xs font-medium text-fg-muted">
                  None — zero dependencies
                </span>
              )}
            </div>
          </section>
        </div>

        {/* Optional CSS Note */}
        {item.cssNote && (
          <section
            id="required-css"
            aria-labelledby="css-heading"
            className="scroll-mt-24 space-y-3"
          >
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
        <section
          id="usage"
          aria-labelledby="usage-heading"
          className="scroll-mt-24 space-y-3"
        >
          <h2 id="usage-heading" className="text-xl font-bold tracking-tight">
            Usage
          </h2>
          <CodeBlock code={item.usage} lang="tsx" title="Example.tsx" />
        </section>

        {/* Props Table */}
        <section
          id="props"
          aria-labelledby="props-heading"
          className="scroll-mt-24 space-y-3"
        >
          <h2 id="props-heading" className="text-xl font-bold tracking-tight">
            Props
          </h2>
          {item.props.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border bg-surface p-5 text-sm text-fg-muted">
              This component takes no required props — drop it straight into your
              layout.
            </p>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-border bg-surface">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-surface-subtle/70 text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
                    <th className="px-5 py-3.5">Prop</th>
                    <th className="px-5 py-3.5">Type</th>
                    <th className="px-5 py-3.5">Default</th>
                    <th className="px-5 py-3.5">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {item.props.map((prop) => (
                    <tr
                      key={prop.name}
                      className="align-top transition-colors hover:bg-surface-subtle/40"
                    >
                      <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs font-semibold text-fg">
                        {prop.name}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs text-fg-muted">
                        <span className="rounded-md border border-border bg-surface-subtle px-2 py-0.5">
                          {prop.type}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs text-fg-muted">
                        {prop.defaultValue ?? "—"}
                      </td>
                      <td className="px-5 py-3.5 text-sm leading-relaxed text-fg-muted">
                        {prop.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Previous and next components"
          className="grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
        >
          {prevItem ? (
            <Link
              href={`/components/${prevItem.category}/${prevItem.slug}`}
              className="group flex items-center gap-3.5 rounded-2xl border border-border bg-surface p-5 transition-all duration-200 hover:border-accent-border hover:shadow-[0_12px_30px_-20px_var(--shadow)]"
            >
              <ArrowLeft
                className="h-4 w-4 shrink-0 text-fg-muted transition-transform duration-200 group-hover:-translate-x-1 group-hover:text-fg"
                aria-hidden
              />
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wider text-fg-muted">
                  Previous · {prevItem.category}
                </p>
                <p className="mt-0.5 truncate text-sm font-bold text-fg">
                  {prevItem.name}
                </p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextItem ? (
            <Link
              href={`/components/${nextItem.category}/${nextItem.slug}`}
              className="group flex items-center justify-end gap-3.5 rounded-2xl border border-border bg-surface p-5 text-right transition-all duration-200 hover:border-accent-border hover:shadow-[0_12px_30px_-20px_var(--shadow)]"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wider text-fg-muted">
                  Next · {nextItem.category}
                </p>
                <p className="mt-0.5 truncate text-sm font-bold text-fg">
                  {nextItem.name}
                </p>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-fg-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-fg"
                aria-hidden
              />
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </article>

      {/* On this page TOC (wide screens) */}
      <aside className="hidden w-44 shrink-0 xl:block">
        <div className="sticky top-24">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
            On this page
          </p>
          <ul className="space-y-1 border-l border-border pl-3.5">
            {tocLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="block rounded-md py-1 text-[13px] text-fg-muted transition-colors hover:text-fg"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
