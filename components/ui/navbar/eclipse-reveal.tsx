"use client";

import { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export interface EclipseLink {
  label: string;
  href: string;
  note: string;
  /** Any CSS background, shown in the preview pane. */
  art: string;
}

const DEFAULT_LINKS: EclipseLink[] = [
  {
    label: "Collections",
    href: "#collections",
    note: "New pieces for this season",
    art: "linear-gradient(140deg,#2b3bd6,#0b0f3a)",
  },
  {
    label: "Atelier",
    href: "#atelier",
    note: "How each piece gets made",
    art: "linear-gradient(200deg,#b9a7ff,#2b3bd6)",
  },
  {
    label: "Stories",
    href: "#stories",
    note: "Notes from the people behind it",
    art: "linear-gradient(160deg,#ff9f7a,#5b2a86)",
  },
  {
    label: "Visit",
    href: "#visit",
    note: "Find the showroom",
    art: "linear-gradient(120deg,#0f766e,#0b1220)",
  },
];

export function EclipseReveal({
  brand = "Maison",
  links = DEFAULT_LINKS,
}: {
  brand?: string;
  links?: EclipseLink[];
}) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);
  const root = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const panelId = useId();

  useGSAP(
    () => {
      timeline.current = gsap
        .timeline({ paused: true, defaults: { ease: "expo.inOut" } })
        .fromTo("[data-panel]", { height: 0 }, { height: "auto", duration: 0.9 })
        .to("[data-top]", { y: 4, rotate: 45, duration: 0.5 }, 0)
        .to("[data-bottom]", { y: -4, rotate: -45, duration: 0.5 }, 0)
        .fromTo(
          "[data-line]",
          { yPercent: 115, rotate: 4 },
          {
            yPercent: 0,
            rotate: 0,
            duration: 0.8,
            stagger: 0.07,
            ease: "expo.out",
          },
          0.35
        )
        .fromTo(
          "[data-preview]",
          { clipPath: "inset(100% 0% 0% 0% round 20px)" },
          { clipPath: "inset(0% 0% 0% 0% round 20px)", duration: 0.9 },
          0.2
        );
    },
    { scope: root }
  );

  useEffect(() => {
    const tl = timeline.current;
    if (!tl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      tl.progress(open ? 1 : 0).pause();
    } else if (open) {
      tl.timeScale(1).play();
    } else {
      tl.timeScale(1.6).reverse();
    }
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      ref={root}
      className="w-full max-w-3xl overflow-hidden rounded-[28px] border border-white/10 bg-zinc-950 text-white shadow-[0_30px_70px_-30px_rgba(0,0,0,0.7)]"
    >
      <div className="flex h-16 items-center justify-between px-5">
        <a href="#" className="text-lg font-semibold tracking-[-0.03em]">
          {brand}
        </a>
        <button
          ref={toggle}
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex cursor-pointer items-center gap-3 rounded-full border border-white/15 py-2 pl-4 pr-3 text-xs font-semibold transition-colors hover:bg-white/10"
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden className="flex w-4 flex-col gap-[7px] py-px">
            <span data-top className="h-px w-full bg-white" />
            <span data-bottom className="h-px w-full bg-white" />
          </span>
        </button>
      </div>

      <div data-panel id={panelId} inert={!open} className="h-0 overflow-hidden">
        <div className="grid gap-5 border-t border-white/10 p-5 sm:grid-cols-[1.2fr_1fr]">
          <nav aria-label="Primary">
            {links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onPointerEnter={() => setCurrent(i)}
                onFocus={() => setCurrent(i)}
                onClick={() => setOpen(false)}
                className="block overflow-hidden py-1"
              >
                <span data-line className="block origin-left">
                  <span
                    className={`block text-4xl font-semibold tracking-[-0.045em] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none sm:text-5xl ${
                      current === i ? "translate-x-2 opacity-100" : "opacity-40"
                    }`}
                  >
                    {link.label}
                  </span>
                </span>
              </a>
            ))}
          </nav>

          <div
            data-preview
            aria-hidden
            className="relative hidden min-h-56 overflow-hidden rounded-[20px] sm:block"
          >
            {links.map((link, i) => (
              <div
                key={link.href}
                style={{ background: link.art }}
                className={`absolute inset-0 flex items-end p-5 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                  current === i ? "scale-100 opacity-100" : "scale-110 opacity-0"
                }`}
              >
                <p className="text-sm font-medium">{link.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

export default EclipseReveal;
