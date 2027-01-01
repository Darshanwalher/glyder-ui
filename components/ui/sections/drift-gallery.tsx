"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export interface DriftItem {
  title: string;
  note: string;
  href: string;
  art: string;
}

const DEFAULT_ITEMS: DriftItem[] = [
  {
    title: "Tidal",
    note: "Brand identity",
    href: "#tidal",
    art: "linear-gradient(145deg,#2b3bd6,#0b0f3a)",
  },
  {
    title: "Ember",
    note: "Campaign site",
    href: "#ember",
    art: "linear-gradient(145deg,#ff8a5b,#7a1f4b)",
  },
  {
    title: "Moss",
    note: "Mobile app",
    href: "#moss",
    art: "linear-gradient(145deg,#3ecf8e,#0b3b34)",
  },
  {
    title: "Orchid",
    note: "Online store",
    href: "#orchid",
    art: "linear-gradient(145deg,#c79bff,#3b1670)",
  },
  {
    title: "Solar",
    note: "Dashboard",
    href: "#solar",
    art: "linear-gradient(145deg,#ffd34e,#a14a00)",
  },
];

const REDUCE = "(prefers-reduced-motion: reduce)";

// Scrolling down moves the cards sideways.
export function DriftGallery({
  items = DEFAULT_ITEMS,
  scoped = false,
}: {
  items?: DriftItem[];
  /** Run inside a contained scroll box, for previews. */
  scoped?: boolean;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);

  const distance = () =>
    Math.max(
      0,
      (track.current?.scrollWidth ?? 0) - (view.current?.clientWidth ?? 0)
    );

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const resize = () => {
          section.current!.style.height = `${
            view.current!.offsetHeight + distance()
          }px`;
        };
        view.current!.style.overflow = "hidden";
        resize();
        ScrollTrigger.addEventListener("refreshInit", resize);

        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section.current,
            scroller: scoped ? scroller.current : undefined,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        timeline
          .to(track.current, { x: () => -distance() }, 0)
          .fromTo(bar.current, { scaleX: 0 }, { scaleX: 1 }, 0);
        trigger.current = timeline.scrollTrigger ?? null;

        return () => {
          ScrollTrigger.removeEventListener("refreshInit", resize);
          section.current?.style.removeProperty("height");
          view.current?.style.removeProperty("overflow");
          trigger.current = null;
        };
      });
      return () => mm.revert();
    },
    { scope: section, dependencies: [items, scoped], revertOnUpdate: true }
  );

  const tilt = contextSafe((e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse" || window.matchMedia(REDUCE).matches) return;
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    card.style.setProperty("--x", `${x * 100}%`);
    card.style.setProperty("--y", `${y * 100}%`);
    gsap.to(card, {
      rotateY: (x - 0.5) * 10,
      rotateX: (0.5 - y) * 10,
      y: -8,
      transformPerspective: 800,
      duration: 0.5,
      ease: "power3.out",
      overwrite: "auto",
    });
  });

  const settle = contextSafe((e: React.PointerEvent<HTMLAnchorElement>) => {
    gsap.to(e.currentTarget, {
      rotateX: 0,
      rotateY: 0,
      y: 0,
      duration: 0.9,
      ease: "elastic.out(1,0.6)",
      overwrite: "auto",
    });
  });

  // Keep keyboard-focused cards on screen.
  const reveal = (card: HTMLElement) => {
    const st = trigger.current;
    if (!st || !card.matches(":focus-visible")) return;
    view.current!.scrollLeft = 0;
    st.scroll(st.start + Math.min(card.offsetLeft - 24, distance()));
  };

  const gallery = (
    <section ref={section} className="relative w-full">
      <div
        ref={view}
        className={`sticky top-0 flex w-full flex-col justify-center overflow-x-auto bg-zinc-950 ${
          scoped ? "h-80" : "h-screen"
        }`}
      >
        <div ref={track} className="relative flex w-max gap-5 px-6 py-4">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onPointerMove={tilt}
              onPointerLeave={settle}
              onFocus={(e) => reveal(e.currentTarget)}
              className={`group relative shrink-0 cursor-pointer overflow-hidden rounded-3xl text-white ${
                scoped ? "h-60 w-56" : "h-[60vh] w-[75vw] sm:w-96"
              }`}
            >
              <span
                aria-hidden
                style={{ background: item.art }}
                className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 motion-reduce:transition-none"
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-[radial-gradient(220px_circle_at_var(--x,50%)_var(--y,50%),rgba(255,255,255,0.35),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <span className="absolute inset-x-5 bottom-5">
                <span className="block text-3xl font-bold tracking-tight transition-transform duration-500 group-hover:-translate-y-1">
                  {item.title}
                </span>
                <span className="block text-sm opacity-70 transition-opacity duration-500 group-hover:opacity-100">
                  {item.note}
                </span>
              </span>
            </a>
          ))}
        </div>
        <span
          aria-hidden
          className="mx-6 h-0.5 overflow-hidden rounded-full bg-white/15"
        >
          <span
            ref={bar}
            className="block h-full origin-left scale-x-0 bg-[#5363ee] motion-reduce:hidden"
          />
        </span>
      </div>
    </section>
  );

  if (!scoped) return gallery;

  return (
    <div
      ref={scroller}
      className="h-80 w-full overflow-y-auto overscroll-contain rounded-2xl"
    >
      {gallery}
    </div>
  );
}

export default DriftGallery;
