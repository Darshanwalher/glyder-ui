"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Words drift in from the right one after another and pack into a tight paragraph.
export function GlideText({
  text = "Every great idea starts small. A rough sketch, a late night, one more try, until the motion finally feels right and the whole thing comes alive.",
  className = "",
  scoped = false,
}: {
  text?: string;
  className?: string;
  /** Run inside a contained scroll box, for previews. */
  scoped?: boolean;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const root = section.current!;
        const words = root.querySelectorAll("[data-word]");
        // A fixed total delay keeps the pacing the same for short and long text.
        const stagger = { amount: 2.2 };
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            scroller: scoped ? scroller.current! : undefined,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.5, // longer catch-up softens mouse wheel steps
            invalidateOnRefresh: true,
          },
        });
        timeline
          .fromTo(
            words,
            { x: () => root.clientWidth * 0.75, skewX: -8, force3D: true },
            { x: 0, skewX: 0, duration: 1.4, ease: "power3.out", stagger },
            0
          )
          // Fading on its own curve lets each word appear gently while still moving.
          .fromTo(words, { opacity: 0 }, { opacity: 1, duration: 1, ease: "sine.inOut", stagger }, 0)
          // A slow settle of the whole paragraph adds depth.
          .fromTo(
            root.querySelector("[data-copy]"),
            { y: 40, scale: 0.97, transformOrigin: "left center" },
            { y: 0, scale: 1, duration: 3.6, ease: "sine.out" },
            0
          )
          .to({}, { duration: 0.7 }); // hold the finished paragraph
      });
      return () => mm.revert();
    },
    { scope: section, dependencies: [text, scoped], revertOnUpdate: true }
  );

  const content = (
    <section
      ref={section}
      className={`relative w-full bg-[#111111] text-white motion-reduce:!h-auto ${
        scoped ? "h-[1000px]" : "h-[400vh]"
      }`}
    >
      <div
        className={`sticky top-0 flex items-center overflow-hidden px-[2vw] motion-reduce:static motion-reduce:h-auto motion-reduce:py-16 ${
          scoped ? "h-80" : "h-screen"
        }`}
      >
        <p
          data-copy
          aria-label={text}
          className={`max-w-[14em] text-balance font-medium antialiased leading-[1.02] tracking-[-0.045em] ${
            scoped ? "pl-4 text-2xl sm:text-3xl" : "text-[clamp(2rem,4vw,5rem)]"
          } ${className}`}
        >
          {text.split(" ").map((word, i) => (
            <span key={`${word}-${i}`} aria-hidden>
              <span data-word className="inline-block opacity-0 will-change-[transform,opacity] motion-reduce:opacity-100">
                {word}
              </span>{" "}
            </span>
          ))}
        </p>
        {/* Soft right edge so words emerge instead of being clipped */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-[14vw] bg-gradient-to-l from-[#111111] to-transparent motion-reduce:hidden"
        />
      </div>
    </section>
  );

  if (!scoped) return content;

  return (
    <div ref={scroller} className="h-80 w-full overflow-y-auto overscroll-contain rounded-2xl">
      {content}
    </div>
  );
}

export default GlideText;