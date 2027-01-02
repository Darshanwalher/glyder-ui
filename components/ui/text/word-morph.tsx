"use client";

import { useId, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const WORDS = ["Design", "Motion", "Craft", "Glyder"];

// Each word melts into the next. Hover to pause.
export function WordMorph({ words = WORDS }: { words?: string[] }) {
  const id = `morph-${useId().replace(/:/g, "")}`;
  const root = useRef<HTMLDivElement>(null);
  const from = useRef<HTMLSpanElement>(null);
  const to = useRef<HTMLSpanElement>(null);
  const loop = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const set = (el: HTMLSpanElement, amount: number) => {
          const a = Math.max(amount, 0.001);
          el.style.filter = `blur(${Math.min(8 / a - 8, 80)}px)`;
          el.style.opacity = String(Math.pow(a, 0.4));
        };
        const tl = gsap.timeline({ repeat: -1 });
        words.forEach((word, i) => {
          const next = words[(i + 1) % words.length];
          const state = { p: 0 };
          tl.to(state, {
            p: 1,
            duration: 1,
            delay: 1.2,
            ease: "sine.inOut",
            onUpdate: () => {
              from.current!.textContent = word;
              to.current!.textContent = next;
              set(from.current!, 1 - state.p);
              set(to.current!, state.p);
            },
          });
        });
        loop.current = tl;
        return () => {
          loop.current = null;
        };
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [words.join("|")], revertOnUpdate: true }
  );

  return (
    <div
      ref={root}
      onPointerEnter={() => loop.current?.pause()}
      onPointerLeave={() => loop.current?.resume()}
      className="w-full cursor-pointer select-none text-6xl font-extrabold tracking-[-0.04em] sm:text-8xl"
    >
      <span className="sr-only">{words.join(", ")}</span>
      <svg aria-hidden className="absolute h-0 w-0">
        <filter id={id}>
          <feColorMatrix
            in="SourceGraphic"
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 255 -140"
          />
        </filter>
      </svg>
      <div
        aria-hidden
        className="grid h-[1.4em] place-items-center"
        style={{ filter: `url(#${id})` }}
      >
        <span ref={from} className="col-start-1 row-start-1">
          {words[0]}
        </span>
        <span ref={to} className="col-start-1 row-start-1 opacity-0">
          {words[1 % words.length]}
        </span>
      </div>
    </div>
  );
}

export default WordMorph;
