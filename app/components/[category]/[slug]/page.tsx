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
import { InstallBlock } from "../../../../components/install-tabs";
import { CopyButton } from "../../../../components/copy-button";
import { OnThisPage } from "../../../../components/on-this-page";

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
  const engineLabel = item.engine ?? (item.motion ? "Motion" : "CSS");

  const tocLinks = [
    { id: "preview", label: "Preview" },
    { id: "installation", label: "Installation" },
    ...(item.cssNote ? [{ id: "required-css", label: "Required CSS" }] : []),
    { id: "usage", label: "Usage" },
    { id: "props", label: "Props" },
  ];

  return (
    <div className="flex min-w-0 gap-10">
      <article className="min-w-0 flex-1 space-y-10 pb-6">
        {/* Compact header so the preview stage starts within 280px at 1440x900 */}
        <header className="space-y-3">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-[13px] text-fg-muted"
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

          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-[32px] font-semibold leading-tight tracking-tight sm:text-[40px]">
                  {item.name}
                </h1>
                <span className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[12px] text-fg-muted">
                  {engineLabel}
                </span>
              </div>
              <p className="mt-1.5 line-clamp-2 text-[15px] leading-relaxed text-fg-muted">
                {item.description}
              </p>
            </div>

            <div className="shrink-0 pt-1">
              <CopyButton
                text={shadcnCmd}
                label="Copy install command"
                variant="primary"
              />
            </div>
          </div>
        </header>

        {/* Preview / Code Workbench */}
        <div id="preview" className="scroll-mt-20">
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

        {/* Merged Installation + Dependencies */}
        <section
          id="installation"
          aria-labelledby="install-heading"
          className="scroll-mt-20 space-y-3"
        >
          <h2
            id="install-heading"
            className="text-[22px] font-semibold tracking-tight"
          >
            Installation
          </h2>
          <InstallBlock
            shadcnCmd={shadcnCmd}
            dependencies={item.dependencies}
          />
        </section>

        {/* Optional CSS Note */}
        {item.cssNote && (
          <section
            id="required-css"
            aria-labelledby="css-heading"
            className="scroll-mt-20 space-y-3"
          >
            <h2
              id="css-heading"
              className="text-[22px] font-semibold tracking-tight"
            >
              Required CSS
            </h2>
            <p className="text-[15px] text-fg-muted">
              Add these rules to your global stylesheet so the animation runs
              cleanly and respects reduced motion.
            </p>
            <CodeBlock code={item.cssNote} lang="css" title="app/globals.css" />
          </section>
        )}

        {/* Usage Example */}
        <section
          id="usage"
          aria-labelledby="usage-heading"
          className="scroll-mt-20 space-y-3"
        >
          <h2
            id="usage-heading"
            className="text-[22px] font-semibold tracking-tight"
          >
            Usage
          </h2>
          <CodeBlock code={item.usage} lang="tsx" title="Example.tsx" />
        </section>

        {/* Props Table */}
        <section
          id="props"
          aria-labelledby="props-heading"
          className="scroll-mt-20 space-y-3"
        >
          <h2
            id="props-heading"
            className="text-[22px] font-semibold tracking-tight"
          >
            Props
          </h2>
          {item.props.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border bg-surface p-4 text-[15px] text-fg-muted">
              No required props — drop it straight into your layout.
            </p>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-border bg-surface">
              <table className="w-full min-w-[540px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border bg-surface-subtle/60 text-[13px] font-semibold text-fg-muted">
                    <th className="px-4 py-3">Prop</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Default</th>
                    <th className="px-4 py-3">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-[15px]">
                  {item.props.map((prop) => (
                    <tr
                      key={prop.name}
                      className="align-top transition-colors hover:bg-surface-subtle/40"
                    >
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-[13px] font-medium text-fg">
                        {prop.name}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-[12px] text-fg-muted">
                        {prop.type}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-[12px] text-fg-muted">
                        {prop.defaultValue ?? "—"}
                      </td>
                      <td className="px-4 py-3 text-[14px] leading-relaxed text-fg-muted">
                        {prop.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Previous / Next */}
        <nav
          aria-label="Previous and next components"
          className="grid gap-3 border-t border-border pt-6 sm:grid-cols-2"
        >
          {prevItem ? (
            <Link
              href={`/components/${prevItem.category}/${prevItem.slug}`}
              className="group flex items-center gap-3 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-border-strong"
            >
              <ArrowLeft
                className="h-4 w-4 shrink-0 text-fg-muted transition-transform group-hover:-translate-x-0.5 group-hover:text-fg"
                aria-hidden
              />
              <div className="min-w-0">
                <p className="text-[12px] text-fg-muted">
                  Previous · {prevItem.category}
                </p>
                <p className="truncate text-[15px] font-semibold text-fg">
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
              className="group flex items-center justify-end gap-3 rounded-xl border border-border bg-surface p-4 text-right transition-colors hover:border-border-strong"
            >
              <div className="min-w-0">
                <p className="text-[12px] text-fg-muted">
                  Next · {nextItem.category}
                </p>
                <p className="truncate text-[15px] font-semibold text-fg">
                  {nextItem.name}
                </p>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-fg-muted transition-transform group-hover:translate-x-0.5 group-hover:text-fg"
                aria-hidden
              />
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </article>

      {/* Scroll-spy TOC */}
      <OnThisPage items={tocLinks} />
    </div>
  );
}
