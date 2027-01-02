"use client";

import { useId, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

// Text ripples like water. Faster cursor movement makes bigger waves.
export function LiquidRipple({ text = "Liquid" }: { text?: string }) {
  const id = `ripple-${useId().replace(/:/g, "")}`;
  const root = useRef<HTMLParagraphElement>(null);
  const noise = useRef<SVGFETurbulenceElement>(null);
  const map = useRef<SVGFEDisplacementMapElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const wave = useRef({ power: 0, phase: 0 });
  const { contextSafe } = useGSAP({ scope: root });

  const draw = () => {
    const { power, phase } = wave.current;
    map.current?.setAttribute("scale", String(power));
    noise.current?.setAttribute(
      "baseFrequency",
      `${0.008 + Math.sin(phase) * 0.003} ${0.06 + Math.cos(phase) * 0.02}`
    );
    // Drop the filter at rest so the text stays crisp.
    if (label.current)
      label.current.style.filter = power > 0.3 ? `url(#${id})` : "none";
  };

  const stir = contextSafe((strength: number) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.killTweensOf(wave.current);
    gsap
      .timeline({ onUpdate: draw })
      .to(wave.current, { power: strength, duration: 0.4, ease: "power2.out" })
      .to(wave.current, { power: 0, duration: 1.8, ease: "power3.out" });
    gsap.to(wave.current, { phase: "+=7", duration: 2.2, ease: "sine.out" });
  });

  return (
    <p
      ref={root}
      onPointerEnter={() => stir(28)}
      onPointerMove={(e) =>
        stir(Math.min(55, 14 + Math.hypot(e.movementX, e.movementY) * 2))
      }
      className="cursor-pointer select-none text-7xl font-extrabold tracking-[-0.05em] sm:text-9xl"
    >
      <svg aria-hidden className="absolute h-0 w-0">
        <filter id={id} x="-20%" y="-40%" width="140%" height="180%">
          <feTurbulence
            ref={noise}
            type="fractalNoise"
            baseFrequency="0.008 0.06"
            numOctaves="1"
            result="noise"
          />
          <feDisplacementMap
            ref={map}
            in="SourceGraphic"
            in2="noise"
            scale="0"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      <span ref={label} className="inline-block px-4 py-2">
        {text}
      </span>
    </p>
  );
}

export default LiquidRipple;
