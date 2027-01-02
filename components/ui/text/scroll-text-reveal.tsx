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
  const sectionRef = useRef<HTMLDivElement>(null);
  const words = text.split(" ");

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const ink = section.querySelectorAll("[data-ink]");
        const glow = section.querySelectorAll("[data-glow]");
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            scroller: scoped ? scrollerRef.current! : undefined,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
          },
        });

        timeline
          // Each word sharpens and rises into place.
          .fromTo(
            ink,
            { opacity: 0.1, filter: "blur(6px)", y: "0.18em" },
            { opacity: 1, filter: "blur(0px)", y: 0, duration: 1, stagger: 0.25, ease: "power2.out" },
            0
          )
          // A cobalt highlight passes over the word being read, then fades.
          .fromTo(
            glow,
            { opacity: 0 },
            {
              keyframes: { opacity: [0, 1, 0] },
              duration: 1.6,
              stagger: 0.25,
              ease: "none",
            },
            0
          )
          .fromTo(
            section.querySelector("[data-progress]"),
            { scaleX: 0 },
            { scaleX: 1, duration: timeline.duration(), ease: "none" },
            0
          )
          .to({}, { duration: 1 }); // hold the finished headline
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [text, scoped], revertOnUpdate: true }
  );

  const content = (
    <div
      ref={sectionRef}
      className={`relative w-full motion-reduce:!h-auto ${scoped ? "h-[640px]" : "h-[260vh]"}`}
    >
      <div
        className={`sticky top-0 flex flex-col items-center justify-center px-6 motion-reduce:static motion-reduce:h-auto motion-reduce:py-20 ${
          scoped ? "h-60" : "h-screen"
        }`}
      >
        <p
          className={`max-w-4xl text-balance text-center font-semibold leading-[1.15] tracking-[-0.04em] text-zinc-950 dark:text-zinc-50 ${
            scoped ? "text-xl sm:text-2xl" : "text-4xl sm:text-6xl"
          } ${className}`}
        >
          <span className="sr-only">{text}</span>
          <span aria-hidden>
            {words.map((word, i) => (
              <span key={i}>
                <span className="relative inline-block">
                  <span data-ink className="inline-block">{word}</span>
                  <span
                    data-glow
                    className="absolute inset-0 text-[#2b3bd6] opacity-0 [text-shadow:0_0_28px_rgba(43,59,214,0.45)] dark:text-[#8b98ff]"
                  >
                    {word}
                  </span>
                </span>{" "}
              </span>
            ))}
          </span>
        </p>
        <span
          aria-hidden
          className="mt-8 h-px w-24 overflow-hidden bg-zinc-200 motion-reduce:hidden dark:bg-zinc-800"
        >
          <span data-progress className="block h-full origin-left scale-x-0 bg-[#2b3bd6]" />
        </span>
      </div>
    </div>
  );

  if (!scoped) return content;

  return (
    <div
      ref={scrollerRef}
      className="h-60 w-full overflow-y-auto overscroll-contain rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
    >
      {content}
    </div>
  );
}