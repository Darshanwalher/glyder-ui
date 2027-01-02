"use client";

import { useId, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Scroll "through" the middle letter into the next section.
// Pick a word whose middle letter has a centre stem, such as T or I.
export function ZoomPortal({
  word = "ENTER",
  children,
  scoped = false,
}: {
  word?: string;
  children?: React.ReactNode;
  scoped?: boolean;
}) {
  const maskId = `portal-${useId().replace(/:/g, "")}`;
  const scroller = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const text = useRef<SVGTextElement>(null);
  const cover = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const state = { p: 0 };
        const zoom = () => {
          const el = text.current!;
          const box = el.getExtentOfChar(Math.floor(word.length / 2));
          const x = box.x + box.width / 2;
          const y = box.y + box.height * 0.55;
          const s = Math.pow(90, state.p); // exponential growth reads as constant speed
          el.setAttribute(
            "transform",
            `translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`
          );
        };
        gsap
          .timeline({
            scrollTrigger: {
              trigger: section.current,
              scroller: scoped ? scroller.current! : undefined,
              start: "top top",
              end: "bottom bottom",
              scrub: 1.2,
            },
          })
          .to(state, { p: 1, duration: 1, ease: "power1.in", onUpdate: zoom })
          .to(cover.current, { autoAlpha: 0, duration: 0.15 }, 0.85);
        return () => text.current?.removeAttribute("transform");
      });
      return () => mm.revert();
    },
    { scope: section, dependencies: [word, scoped], revertOnUpdate: true }
  );

  const height = scoped ? "h-80" : "h-screen";
  const content = (
    <section
      ref={section}
      className={`relative w-full ${scoped ? "h-[900px]" : "h-[300vh]"}`}
    >
      <div className={`sticky top-0 overflow-hidden ${height}`}>
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#2b3bd6] via-[#6d4aff] to-[#0b0f3a] p-8 text-center text-3xl font-semibold text-white">
          {children ?? "Welcome inside."}
        </div>
        <svg
          ref={cover}
          aria-label={word}
          role="img"
          viewBox="0 0 1000 600"
          className="pointer-events-none absolute inset-0 h-full w-full motion-reduce:hidden"
        >
          <defs>
            <mask
              id={maskId}
              maskUnits="userSpaceOnUse"
              x="-3000"
              y="-3000"
              width="7000"
              height="7000"
            >
              <rect x="-3000" y="-3000" width="7000" height="7000" fill="white" />
              <text
                ref={text}
                x="500"
                y="370"
                textAnchor="middle"
                fontSize="210"
                fontWeight="800"
                fill="black"
              >
                {word}
              </text>
            </mask>
          </defs>
          <rect
            x="-3000"
            y="-3000"
            width="7000"
            height="7000"
            fill="#0a0a0c"
            mask={`url(#${maskId})`}
          />
        </svg>
      </div>
    </section>
  );

  if (!scoped) return content;
  return (
    <div
      ref={scroller}
      className="h-80 w-full overflow-y-auto overscroll-contain rounded-2xl"
    >
      {content}
    </div>
  );
}

export default ZoomPortal;
