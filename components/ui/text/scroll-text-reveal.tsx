"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ScrollTextRevealProps {
  text: string;
  className?: string;
  /** Optional scroll container for preview boxes or inner panels. */
  scoped?: boolean;
}

export function ScrollTextReveal({
  text,
  className = "",
  scoped = false,
}: ScrollTextRevealProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const words = text.split(" ");

  useGSAP(
    () => {
      const target = triggerRef.current;
      if (!target) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".mk-scrub-word", { opacity: 1 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".mk-scrub-word",
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: target,
              scroller: scoped ? scrollerRef.current : undefined,
              start: scoped ? "top 80%" : "top 75%",
              end: scoped ? "bottom 40%" : "bottom 45%",
              scrub: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: triggerRef, dependencies: [text, scoped] }
  );

  const inner = (
    <div
      ref={triggerRef}
      className={scoped ? "py-24 px-5" : "py-20"}
    >
      <p
        className={`font-bold leading-[1.2] tracking-tight text-fg ${
          scoped ? "text-xl sm:text-2xl" : "text-3xl sm:text-5xl"
        } ${className}`}
      >
        {words.map((word, i) => (
          <span key={i} className="mk-scrub-word mr-[0.28em] inline-block">
            {word}
          </span>
        ))}
      </p>
    </div>
  );

  if (scoped) {
    return (
      <div
        ref={scrollerRef}
        className="h-60 w-full overflow-y-auto overscroll-contain rounded-xl border border-border bg-surface"
      >
        <p className="px-5 pt-4 text-center text-xs text-fg-muted">
          Scroll inside to illuminate the headline ↓
        </p>
        {inner}
        <div className="h-24" />
      </div>
    );
  }

  return inner;
}
