"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// Lines are masked, and each word glides up out of them.
export function SilkRise({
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
        SplitText.create(ref.current, {
          type: "lines,words",
          mask: "lines",
          autoSplit: true,
          onSplit: (split) =>
            gsap.from(split.words, {
              yPercent: 115,
              rotate: 4,
              duration: 1.2,
              stagger: 0.05,
              ease: "expo.out",
              scrollTrigger: {
                trigger: ref.current,
                start: "top 90%",
                once: true,
              },
            }),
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
      className={`text-4xl font-bold leading-tight tracking-tight ${className}`}
    >
      {text}
    </p>
  );
}

export default SilkRise;
