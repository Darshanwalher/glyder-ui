import Link from "next/link";
import { SiteHeader } from "../components/site-header";
import { HomeDemo } from "../components/home-demo";
import { components, getCategories } from "../lib/components";

const sectionOrder = ["navbar", "footer", "cards", "buttons", "text", "sections"];
const featuredSlugs = [
  "floating-dock",
  "bento-glow-grid",
  "shimmer-button",
  "cursor-reveal-list",
];
const bentoSpans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

const steps = [
  {
    title: "Browse",
    description:
      "Filter by section, preview light and dark modes, and test desktop or mobile widths.",
  },
  {
    title: "Copy",
    description:
      "Grab clean TypeScript source, or run the shadcn CLI command with dependencies included.",
  },
  {
    title: "Paste",
    description:
      "Standard Tailwind classes, reduced motion respected, and no lock-in to this site.",
  },
];

const css = `
  .gl-aura {
    background:
      radial-gradient(50% 60% at 50% 0%, color-mix(in srgb, var(--color-accent, var(--accent)) 28%, transparent), transparent 70%);
  }
  .gl-grid {
    background-image:
      linear-gradient(color-mix(in srgb, var(--border-strong) 35%, transparent) 1px, transparent 1px),
      linear-gradient(90deg, color-mix(in srgb, var(--border-strong) 35%, transparent) 1px, transparent 1px);
    background-size: 56px 56px;
    mask-image: radial-gradient(70% 60% at 50% 20%, black, transparent);
  }
  .gl-marquee { animation: gl-scroll 40s linear infinite; }
  .gl-strip:hover .gl-marquee { animation-play-state: paused; }
  @keyframes gl-scroll { to { transform: translateX(-50%); } }

  @supports (animation-timeline: view()) {
    .gl-stage {
      animation: gl-flatten linear both;
      animation-timeline: view();
      animation-range: entry 0% cover 45%;
    }
  }
  @keyframes gl-flatten {
    from { transform: perspective(1400px) rotateX(18deg) scale(0.94); }
    to { transform: none; }
  }
  @media (prefers-reduced-motion: reduce) {
    .gl-marquee, .gl-stage { animation: none; }
  }
`;

export default function Home() {
  const categories = getCategories().sort(
    (a, b) => sectionOrder.indexOf(a.slug) - sectionOrder.indexOf(b.slug)
  );
  const featured = featuredSlugs
    .map((slug) => components.find((c) => c.slug === slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div className="min-h-screen bg-bg text-fg">
      <style>{css}</style>
      <SiteHeader />

      <main id="main-content">
        {/* Hero */}
        <section className="relative isolate px-4 pb-20 pt-20 text-center sm:px-6 sm:pt-28">
          <div className="gl-aura pointer-events-none absolute inset-0 -z-10" aria-hidden />
          <div className="gl-grid pointer-events-none absolute inset-0 -z-10" aria-hidden />

          <h1 className="mx-auto max-w-5xl text-balance text-5xl font-semibold leading-[0.95] tracking-[-0.055em] sm:text-7xl lg:text-8xl">
            Motion that feels built&nbsp;in.
          </h1>
          <p className="mx-auto mt-7 max-w-xl text-pretty text-base leading-relaxed text-fg-muted sm:text-lg">
            {components.length} accessible React components with restrained physics,
            built on Motion and GSAP. Preview live, copy the source, or install with
            the shadcn CLI.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              href="/components"
              className="rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_12px_32px_-12px_var(--color-accent)] transition-colors hover:bg-accent-hover"
            >
              Browse components
            </Link>
            <Link
              href="/components/cards"
              className="rounded-full border border-border bg-surface/70 px-7 py-3.5 text-sm font-semibold backdrop-blur transition-colors hover:border-border-strong"
            >
              Explore cards
            </Link>
          </div>

          <div className="gl-stage mx-auto mt-16 max-w-5xl rounded-[2rem] border border-border bg-surface/40 p-2 shadow-2xl backdrop-blur-xl sm:p-3">
            <div className="rounded-3xl border border-border bg-bg p-3 text-left sm:p-8">
              <HomeDemo />
            </div>
          </div>
        </section>

        {/* Component name marquee */}
        <div className="gl-strip overflow-hidden border-y border-border py-5 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <div className="gl-marquee flex w-max" aria-hidden>
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex shrink-0">
                {components.map((c) => (
                  <li
                    key={c.slug}
                    className="whitespace-nowrap px-7 text-2xl font-medium tracking-tight text-fg-muted"
                  >
                    {c.name}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* Featured bento */}
        <section aria-labelledby="featured-heading" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="featured-heading" className="text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
              Touch them first.
            </h2>
            <Link href="/components" className="text-sm font-semibold text-accent hover:underline">
              View all {components.length}
            </Link>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-12">
            {featured.map((item, i) => (
              <article
                key={item.slug}
                className={`group flex min-w-0 flex-col rounded-[1.75rem] border border-border bg-surface p-2 transition-colors hover:border-accent-border ${bentoSpans[i] ?? "lg:col-span-6"}`}
              >
                <div
                  className="relative grid h-72 place-items-center overflow-hidden overscroll-contain rounded-[1.25rem] bg-bg p-5"
                  style={{
                    backgroundImage:
                      "radial-gradient(color-mix(in srgb, var(--border-strong) 50%, transparent) 1px, transparent 1px)",
                    backgroundSize: "18px 18px",
                  }}
                >
                  {item.view}
                </div>
                <div className="px-4 pb-4 pt-5">
                  <div className="flex items-center justify-between gap-3">
                    <Link
                      href={`/components/${item.category}/${item.slug}`}
                      className="text-lg font-semibold tracking-tight group-hover:text-accent"
                    >
                      {item.name}
                    </Link>
                    <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-fg-muted">
                      {item.engine ?? (item.motion ? "Motion" : "CSS")}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-fg-muted">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Stacking workflow cards */}
        <section aria-labelledby="workflow-heading" className="border-t border-border px-4 py-24 sm:px-6">
          <div className="mx-auto max-w-4xl">
            <h2 id="workflow-heading" className="text-center text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
              From preview to production.
            </h2>
            <ol className="mt-14 space-y-8">
              {steps.map((step, i) => (
                <li
                  key={step.title}
                  className="sticky flex min-h-64 flex-col justify-between gap-10 rounded-[2rem] border border-border bg-surface p-8 shadow-[0_-16px_40px_-24px_rgb(0_0_0/0.35)] sm:flex-row sm:items-end sm:p-12"
                  style={{ top: `${6 + i * 1.5}rem` }}
                >
                  <span className="text-8xl font-semibold leading-none tracking-[-0.06em] text-accent sm:text-9xl" aria-hidden>
                    {i + 1}
                  </span>
                  <div className="max-w-sm">
                    <h3 className="text-3xl font-semibold tracking-tight">{step.title}</h3>
                    <p className="mt-3 leading-relaxed text-fg-muted">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Section index */}
        <section aria-labelledby="sections-heading" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
          <h2 id="sections-heading" className="text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
            Browse by section
          </h2>
          <ul className="mt-12 border-t border-border">
            {categories.map((cat) => (
              <li key={cat.slug} className="border-b border-border">
                <Link
                  href={`/components/${cat.slug}`}
                  className="group grid items-center gap-3 py-8 transition-[padding,background-color] duration-300 hover:bg-surface-subtle hover:px-6 focus-visible:bg-surface-subtle motion-reduce:transition-none md:grid-cols-[1fr_1.2fr_auto]"
                >
                  <h3 className="text-3xl font-semibold tracking-tight group-hover:text-accent sm:text-5xl">
                    {cat.label}
                  </h3>
                  <p className="max-w-md text-sm leading-relaxed text-fg-muted">{cat.description}</p>
                  <span className="text-sm tabular-nums text-fg-muted">
                    {cat.count} {cat.count === 1 ? "component" : "components"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="relative overflow-hidden border-t border-border px-4 pt-20 text-center sm:px-6">
        <p className="text-sm text-fg-muted">
          Built with Next.js, Tailwind CSS v4, Motion, and GSAP. Native scrolling, reduced motion respected.
        </p>
        <p
          className="mt-8 select-none bg-gradient-to-b from-fg/25 to-transparent bg-clip-text text-[18vw] font-bold leading-[0.85] tracking-[-0.07em] text-transparent"
          aria-hidden
        >
          Glyder UI
        </p>
      </footer>
    </div>
  );
}