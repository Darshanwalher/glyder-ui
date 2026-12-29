import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "../components/site-header";
import { HomeDemo } from "../components/home-demo";
import { components, getCategories } from "../lib/components";

const sectionOrder = ["navbar", "footer", "cards", "buttons", "text", "sections"];

export default function Home() {
  const categories = getCategories().sort(
    (a, b) => sectionOrder.indexOf(a.slug) - sectionOrder.indexOf(b.slug)
  );

  return (
    <div className="min-h-screen bg-bg text-fg">
      <SiteHeader />

      <main id="main-content">
        {/* Hero */}
        <section className="mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                {components.length} animated components · Motion + Tailwind v4
              </p>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                Motion that feels built&nbsp;in.
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-fg-muted sm:text-lg">
                Clean, accessible React components with restrained physics. Preview
                live, copy the source, or install with the shadcn CLI.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/components/navbar"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
                >
                  Browse components
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link
                  href="/components/cards"
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-fg transition-colors hover:border-border-strong hover:bg-surface-subtle"
                >
                  Explore cards
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HomeDemo />
            </div>
          </div>
        </section>

        {/* Sections Grid */}
        <section
          aria-labelledby="sections-heading"
          className="border-t border-border bg-surface-subtle/35 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2
                  id="sections-heading"
                  className="text-2xl font-bold tracking-tight sm:text-3xl"
                >
                  Browse by section
                </h2>
                <p className="mt-2 text-sm text-fg-muted sm:text-base">
                  Organized primitives ready for drop-in use with light and dark
                  mode.
                </p>
              </div>
              <Link
                href="/components/navbar"
                className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
              >
                All components
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((cat) => {
                const items = components.filter((c) => c.category === cat.slug);
                return (
                  <Link
                    key={cat.slug}
                    href={`/components/${cat.slug}`}
                    className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition-all hover:border-accent-border hover:shadow-sm"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="inline-flex rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-medium text-accent">
                          {cat.count} {cat.count === 1 ? "component" : "components"}
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-fg-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                          aria-hidden
                        />
                      </div>

                      <h3 className="mt-4 text-xl font-bold tracking-tight text-fg">
                        {cat.label}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                        {cat.description}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border pt-4">
                      {items.map((item) => (
                        <span
                          key={item.slug}
                          className="rounded-md border border-border bg-surface-subtle px-2 py-0.5 text-xs text-fg-muted"
                        >
                          {item.name}
                        </span>
                      ))}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-bg py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-xs text-fg-muted sm:flex-row sm:px-6">
          <p>Motion Kit — Built with Next.js, Tailwind CSS v4, and Motion.</p>
          <p>Respects reduced motion · Registry ready</p>
        </div>
      </footer>
    </div>
  );
}
