"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ParallaxShowcaseProps {
  /** When true, runs inside a self-contained scrollable preview box. */
  scoped?: boolean;
}

export function ParallaxShowcase({ scoped = false }: ParallaxShowcaseProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!stageRef.current) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const layers = gsap.utils.toArray<HTMLElement>(".mk-parallax-layer");
        layers.forEach((layer) => {
          const speed = Number(layer.dataset.speed ?? "0");
          gsap.fromTo(
            layer,
            { y: speed },
            {
              y: -speed,
              ease: "none",
              scrollTrigger: {
                trigger: stageRef.current,
                scroller: scoped ? scrollerRef.current : undefined,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });
      });

      return () => mm.revert();
    },
    { scope: stageRef, dependencies: [scoped] }
  );

  const scene = (
    <div
      ref={stageRef}
      className="relative flex min-h-[280px] items-center justify-center overflow-hidden px-6 py-20"
    >
      <div
        data-speed="28"
        className="mk-parallax-layer absolute left-6 top-10 h-24 w-28 rounded-2xl border border-border bg-surface p-3 shadow-md sm:left-10"
      >
        <span className="font-mono text-[10px] text-fg-muted">LAYER 01</span>
        <div className="mt-2 h-2 w-12 rounded-full bg-surface-subtle" />
        <div className="mt-1.5 h-2 w-8 rounded-full bg-surface-subtle" />
      </div>

      <div
        data-speed="-22"
        className="mk-parallax-layer relative z-10 w-52 rounded-2xl bg-[#2b3bd6] p-5 text-white shadow-xl"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest opacity-75">
          ScrollTrigger
        </span>
        <p className="mt-2 text-lg font-bold leading-snug">
          Layered depth on scroll
        </p>
      </div>

      <div
        data-speed="36"
        className="mk-parallax-layer absolute bottom-10 right-6 h-20 w-24 rounded-2xl bg-[#14163a] p-3 text-white shadow-lg sm:right-10"
      >
        <span className="font-mono text-[10px] opacity-70">03</span>
        <p className="mt-3 text-xs font-semibold">Scrub</p>
      </div>
    </div>
  );

  if (scoped) {
    return (
      <div
        ref={scrollerRef}
        className="h-60 w-full overflow-y-auto overscroll-contain rounded-xl border border-border bg-surface-subtle/40"
      >
        <p className="pt-4 text-center text-xs text-fg-muted">
          Scroll inside to move layers at different speeds ↓
        </p>
        {scene}
        <div className="h-24" />
      </div>
    );
  }

  return scene;
}
