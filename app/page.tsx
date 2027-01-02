import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import { HomeDemo } from "../components/home-demo";
import { HomeHeroEnter } from "../components/home-hero-enter";
import { CopyButton } from "../components/copy-button";
import { LazyPreview } from "../components/lazy-preview";
import { components, getCategories } from "../lib/components";
import { SITE_URL } from "../lib/site";

const sectionOrder = ["navbar", "footer", "cards", "buttons", "text", "sections"];
const featuredSlugs = [
  "aurora-glide",
  "liquid-button",
  "bento-glow-grid",
  "image-peek",
];
const bentoSpans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export default function Home() {
  const categories = getCategories().sort(
    (a, b) => sectionOrder.indexOf(a.slug) - sectionOrder.indexOf(b.slug)
  );
  const featured = featuredSlugs
    .map((slug) => components.find((c) => c.slug === slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const installCmd = `npx shadcn@latest add ${SITE_URL}/r/aurora-glide.json`;

  return (
    <div className="flex min-h-screen flex-col bg-bg text-fg">
      <SiteHeader />

      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="mx-auto w-full max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <HomeHeroEnter className="lg:col-span-6">
              <p
                data-hero-enter
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-2.5 py-1 text-[13px] font-medium text-fg-muted"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full bg-accent"
                  aria-hidden
                />
                {components.length} components · Motion &amp; GSAP
              </p>

              <h1
                data-hero-enter
                className="mt-5 text-[40px] font-semibold leading-[1.06] tracking-tight sm:text-[52px] lg:text-[60px]"
              >
                Motion that feels built&nbsp;in.
              </h1>

              <p
                data-hero-enter
                className="mt-4 max-w-lg text-[15px] leading-relaxed text-fg-muted sm:text-[16px]"
              >
                A quiet gallery of animated React components built with Motion,
                GSAP, and Tailwind CSS v4. Preview live, copy the source, or
                install with the shadcn CLI.
              </p>

              <div
                data-hero-enter
                className="mt-7 flex flex-wrap items-center gap-3"
              >
                <Link
                  href="/components"
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-accent px-5 text-[14px] font-semibold text-accent-fg transition-colors hover:bg-accent-hover"
                >
                  Browse components
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link
                  href="/components/cards"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-surface px-5 text-[14px] font-medium text-fg transition-colors hover:border-border-strong"
                >
                  Explore cards
                </Link>
              </div>

              {/* Copyable install command under the buttons */}
              <div
                data-hero-enter
                className="mt-5 flex max-w-xl items-center justify-between gap-3 rounded-xl border border-border bg-surface px-3.5 py-2"
              >
                <code className="min-w-0 truncate font-mono text-[13px] text-fg-muted">
                  {installCmd}
                </code>
                <CopyButton text={installCmd} />
              </div>
            </HomeHeroEnter>

            <div className="lg:col-span-6">
              <HomeDemo />
            </div>
          </div>
        </section>

        {/* Featured Bento Grid */}
        <section
          aria-labelledby="featured-heading"
          className="border-t border-border bg-surface/50 py-16 sm:py-20"
        >
          <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2
                  id="featured-heading"
                  className="text-[22px] font-semibold tracking-tight sm:text-[26px]"
                >
                  Featured components
                </h2>
                <p className="mt-1 text-[15px] text-fg-muted">
                  Selected primitives you can copy or install directly.
                </p>
              </div>
              <Link
                href="/components"
                className="inline-flex items-center gap-1 text-[13px] font-medium text-accent hover:underline"
              >
                View all {components.length}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12">
              {featured.map((item, i) => (
                <article
                  key={item.slug}
                  className={`group flex min-w-0 flex-col rounded-xl border border-border bg-surface transition-[transform,border-color] duration-250 ease-out hover:-translate-y-0.5 hover:border-border-strong motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
                    bentoSpans[i] ?? "lg:col-span-6"
                  }`}
                >
                  <LazyPreview label={item.name}>{item.view}</LazyPreview>
                  <div className="flex items-start justify-between gap-3 p-4">
                    <div className="min-w-0">
                      <Link
                        href={`/components/${item.category}/${item.slug}`}
                        className="text-[16px] font-semibold tracking-tight text-fg transition-colors group-hover:text-accent"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-fg-muted">
                        {item.description}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-md border border-border bg-surface-subtle px-2 py-0.5 font-mono text-[12px] text-fg-muted">
                      {item.engine ?? (item.motion ? "Motion" : "CSS")}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Category Index */}
        <section
          aria-labelledby="categories-heading"
          className="border-t border-border py-16 sm:py-20"
        >
          <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <h2
              id="categories-heading"
              className="text-[22px] font-semibold tracking-tight sm:text-[26px]"
            >
              Browse by section
            </h2>
            <p className="mt-1 text-[15px] text-fg-muted">
              Every category is generated straight from the component registry.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/components/${cat.slug}`}
                  className="group flex flex-col justify-between rounded-xl border border-border bg-surface p-5 transition-[transform,border-color] duration-250 ease-out hover:-translate-y-0.5 hover:border-border-strong motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md border border-border bg-surface-subtle px-2 py-0.5 font-mono text-[12px] tabular-nums text-fg-muted">
                        {cat.count}{" "}
                        {cat.count === 1 ? "component" : "components"}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-fg-muted transition-colors group-hover:text-accent"
                        aria-hidden
                      />
                    </div>
                    <h3 className="mt-4 text-[18px] font-semibold tracking-tight text-fg group-hover:text-accent">
                      {cat.label}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-fg-muted">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Simple Closing Section */}
        <section className="border-t border-border bg-surface/50 py-16 sm:py-20">
          <div className="mx-auto flex max-w-2xl flex-col items-center px-4 text-center sm:px-6">
            <h2 className="text-[28px] font-semibold tracking-tight sm:text-[32px]">
              Ready to explore the library?
            </h2>
            <p className="mt-2.5 text-[15px] text-fg-muted">
              Browse all {components.length} components, inspect source code in
              Monaco, and copy what fits your project.
            </p>
            <Link
              href="/components"
              className="mt-6 inline-flex h-10 items-center gap-2 rounded-lg bg-accent px-5 text-[14px] font-semibold text-accent-fg transition-colors hover:bg-accent-hover"
            >
              Open component gallery
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
