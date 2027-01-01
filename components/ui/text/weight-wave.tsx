"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

// Letters grow bolder near the cursor. Needs a variable font.
export function WeightWave({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { contextSafe } = useGSAP({ scope: ref });

  const wave = contextSafe((x: number | null, y = 0) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    ref.current?.querySelectorAll<HTMLElement>("[data-char]").forEach((char) => {
      const box = char.getBoundingClientRect();
      const distance =
        x === null
          ? Infinity
          : Math.hypot(x - box.x - box.width / 2, y - box.y - box.height / 2);
      const near = Math.max(0, 1 - distance / 140);
      gsap.to(char, {
        fontWeight: 300 + near * 500,
        y: -6 * near,
        duration: 0.6,
        ease: "power3.out",
        overwrite: true,
      });
    });
  });

  return (
    <p
      ref={ref}
      aria-label={text}
      onPointerMove={(e) => wave(e.clientX, e.clientY)}
      onPointerLeave={() => wave(null)}
      className={`cursor-pointer select-none text-5xl font-light tracking-tight ${className}`}
    >
      {text.split(" ").map((word, w) => (
        <span
          key={w}
          aria-hidden
          className="mr-[0.25em] inline-block whitespace-nowrap"
        >
          {word.split("").map((c, i) => (
            <span key={i} data-char className="inline-block">
              {c}
            </span>
          ))}
        </span>
      ))}
    </p>
  );
}

export default WeightWave;
