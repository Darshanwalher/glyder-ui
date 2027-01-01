"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// Letters come into focus like a camera lens.
export function FocusPull({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(ref.current, { type: "words,chars" });
        gsap.from(split.chars, {
          autoAlpha: 0,
          filter: "blur(14px)",
          scale: 1.25,
          y: 10,
          duration: 1.1,
          stagger: { each: 0.03, from: "random" },
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 90%",
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { dependencies: [text], revertOnUpdate: true }
  );

  return (
    <p
      key={text}
      ref={ref}
      className={`text-4xl font-bold tracking-tight ${className}`}
    >
      {text}
    </p>
  );
}

export default FocusPull;
