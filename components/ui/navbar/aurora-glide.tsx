"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export interface AuroraLink {
  label: string;
  href: string;
}

const DEFAULT_LINKS: AuroraLink[] = [
  { label: "Product", href: "#product" },
  { label: "Studio", href: "#studio" },
  { label: "Pricing", href: "#pricing" },
  { label: "Journal", href: "#journal" },
];

const REDUCE = "(prefers-reduced-motion: reduce)";

export function AuroraGlide({
  brand = "Aurora",
  links = DEFAULT_LINKS,
  ctaLabel = "Get started",
  ctaHref = "#start",
}: {
  brand?: string;
  links?: AuroraLink[];
  ctaLabel?: string;
  ctaHref?: string;
}) {
  const [active, setActive] = useState(0);
  const [lit, setLit] = useState(0);
  const activeRef = useRef(0);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const pill = useRef<HTMLLIElement>(null);
  const edges = useRef({ l: 0, r: 0 });

  const paint = () =>
    gsap.set(pill.current, {
      x: edges.current.l,
      width: Math.max(0, edges.current.r - edges.current.l),
    });

  // The leading edge moves faster than the trailing one, so the pill stretches.
  const { contextSafe } = useGSAP({ scope: root });
  const moveTo = contextSafe((index: number, instant = false) => {
    const item = list.current?.children[index + 1] as HTMLElement | undefined;
    if (!item || !item.offsetWidth) return;
    setLit(index);
    const l = item.offsetLeft;
    const r = l + item.offsetWidth;
    gsap.killTweensOf(edges.current);
    if (instant || window.matchMedia(REDUCE).matches) {
      edges.current = { l, r };
      paint();
      return;
    }
    const forward = l > edges.current.l;
    gsap.to(edges.current, {
      l,
      duration: forward ? 0.65 : 0.38,
      ease: "expo.out",
      onUpdate: paint,
    });
    gsap.to(edges.current, {
      r,
      duration: forward ? 0.38 : 0.65,
      ease: "expo.out",
      onUpdate: paint,
    });
  });

  useGSAP(
    () => {
      moveTo(active, true);
      const observer = new ResizeObserver(() => moveTo(activeRef.current, true));
      if (list.current) observer.observe(list.current);

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-enter]", {
          y: -14,
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.06,
          ease: "expo.out",
        });
      });
      return () => {
        observer.disconnect();
        mm.revert();
      };
    },
    { scope: root }
  );

  // Soft light that follows the cursor across the bar.
  const glow = (e: React.PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
  };

  const magnet = contextSafe((e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse" || window.matchMedia(REDUCE).matches) return;
    const box = e.currentTarget.getBoundingClientRect();
    gsap.to(e.currentTarget, {
      x: (e.clientX - box.left - box.width / 2) * 0.25,
      y: (e.clientY - box.top - box.height / 2) * 0.35,
      duration: 0.4,
      ease: "power3.out",
    });
  });

  const release = contextSafe((e: React.PointerEvent<HTMLAnchorElement>) => {
    gsap.to(e.currentTarget, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: "elastic.out(1, 0.45)",
    });
  });

  const choose = (index: number) => {
    activeRef.current = index;
    setActive(index);
    setOpen(false);
    moveTo(index);
  };

  return (
    <header
      ref={root}
      onPointerMove={glow}
      className="group/bar relative w-full max-w-3xl rounded-[28px] border border-zinc-200 bg-white/80 p-1.5 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)] backdrop-blur-2xl dark:border-white/10 dark:bg-zinc-950/80"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(180px_circle_at_var(--x,50%)_0%,rgba(43,59,214,0.14),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover/bar:opacity-100"
      />
      <div className="relative flex items-center justify-between gap-3">
        <a
          data-enter
          href="#"
          className="flex items-center gap-2 pl-2 text-sm font-semibold tracking-tight text-zinc-950 dark:text-white"
        >
          <span
            aria-hidden
            className="h-6 w-6 rounded-full bg-[conic-gradient(from_210deg,#2b3bd6,#aab4ff,#2b3bd6)]"
          />
          {brand}
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul
            ref={list}
            onPointerLeave={() => moveTo(active)}
            onBlur={() => moveTo(active)}
            className="relative flex"
          >
            <li
              ref={pill}
              aria-hidden
              className="absolute inset-y-0 left-0 rounded-full bg-zinc-950 dark:bg-white"
            />
            {links.map((link, i) => (
              <li key={link.href} data-enter>
                <a
                  href={link.href}
                  aria-current={active === i ? "page" : undefined}
                  onPointerEnter={() => moveTo(i)}
                  onFocus={() => moveTo(i)}
                  onClick={() => choose(i)}
                  className={`group relative block px-4 py-2 text-[13px] font-medium transition-colors duration-300 ${
                    lit === i
                      ? "text-white dark:text-zinc-950"
                      : "text-zinc-600 dark:text-zinc-400"
                  }`}
                >
                  <span className="block h-5 overflow-hidden leading-5">
                    {[0, 1].map((copy) => (
                      <span
                        key={copy}
                        aria-hidden={copy === 1}
                        className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full motion-reduce:transition-none"
                      >
                        {link.label}
                      </span>
                    ))}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div data-enter className="flex items-center gap-2">
          <a
            href={ctaHref}
            onPointerMove={magnet}
            onPointerLeave={release}
            className="rounded-full bg-[#2b3bd6] px-5 py-2.5 text-xs font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_10px_24px_-10px_#2b3bd6]"
          >
            {ctaLabel}
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className="cursor-pointer rounded-full border border-zinc-200 px-3.5 py-2 text-xs font-semibold text-zinc-950 dark:border-white/10 dark:text-white md:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <div
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none md:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <nav aria-label="Mobile" className="overflow-hidden">
          {links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => choose(i)}
              className="block px-3 py-3 text-lg font-semibold text-zinc-950 dark:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default AuroraGlide;
