"use client";

import { useRef, useState } from "react";
import gsap from "gsap";

const LINKS = ["Index", "Gallery", "Archive", "Info"];
const CORNERS = [
  "left-0 top-0 border-l-2 border-t-2",
  "right-0 top-0 border-r-2 border-t-2",
  "bottom-0 left-0 border-b-2 border-l-2",
  "bottom-0 right-0 border-b-2 border-r-2",
];

// A camera-style frame glides to the hovered link while the others blur.
export function FocusFrame({
  brand = "Aperture",
  links = LINKS,
}: {
  brand?: string;
  links?: string[];
}) {
  const frame = useRef<HTMLSpanElement>(null);
  const [focus, setFocus] = useState<number | null>(null);

  const aim = (el: HTMLElement, i: number) => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const first = focus === null;
    setFocus(i);
    gsap.to(frame.current, {
      x: el.offsetLeft,
      y: el.offsetTop,
      width: el.offsetWidth,
      height: el.offsetHeight,
      duration: reduce || first ? 0 : 0.6,
      ease: "expo.out",
      overwrite: true,
    });
  };

  return (
    <header className="flex w-full max-w-3xl flex-wrap items-center justify-between gap-3 border border-white/10 bg-black px-6 py-4 text-white">
      <a href="#" className="cursor-pointer text-sm font-semibold tracking-wide">
        {brand}
      </a>
      <nav
        aria-label="Primary"
        onPointerLeave={() => setFocus(null)}
        onBlur={() => setFocus(null)}
        className="relative flex flex-wrap"
      >
        <span
          ref={frame}
          aria-hidden
          className={`pointer-events-none absolute left-0 top-0 transition-opacity duration-300 ${
            focus === null ? "opacity-0" : "opacity-100"
          }`}
        >
          {CORNERS.map((c) => (
            <span
              key={c}
              className={`absolute h-2.5 w-2.5 border-[#ffb020] ${c}`}
            />
          ))}
        </span>
        {links.map((label, i) => (
          <a
            key={label}
            href={`#${label.toLowerCase()}`}
            onPointerEnter={(e) => aim(e.currentTarget, i)}
            onFocus={(e) => aim(e.currentTarget, i)}
            className={`cursor-pointer px-4 py-2 text-sm font-medium transition-[filter,opacity] duration-500 ${
              focus !== null && focus !== i ? "opacity-40 blur-[2px]" : ""
            }`}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

export default FocusFrame;
