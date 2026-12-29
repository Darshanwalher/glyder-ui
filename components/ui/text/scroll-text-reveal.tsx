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

      const wordsInScope = target.querySelectorAll<HTMLElement>("[data-scrub-word]");
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(wordsInScope, { opacity: 1 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          wordsInScope,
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
    <div ref={triggerRef} className={scoped ? "px-5 py-24" : "py-20"}>
      <p
        className={`font-bold leading-[1.2] tracking-tight text-zinc-950 dark:text-zinc-50 ${
          scoped ? "text-xl sm:text-2xl" : "text-3xl sm:text-5xl"
        } ${className}`}
      >
        {words.map((word, i) => (
          <span
            key={i}
            data-scrub-word
            className="mr-[0.28em] inline-block"
          >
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
        className="h-60 w-full overflow-y-auto overscroll-contain rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
      >
        <p className="px-5 pt-4 text-center text-xs text-zinc-600 dark:text-zinc-400">
          Scroll inside to illuminate the headline ↓
        </p>
        {inner}
        <div className="h-24" />
      </div>
    );
  }

  return inner;
}
