"use client";

import gsap from "gsap";

const LINKS = ["Shop", "Drops", "Lookbook", "Cart"];

// Letters roll over one after another in a wave.
function roll(el: HTMLElement, up: boolean) {
  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  gsap.to(el.querySelectorAll("[data-letter]"), {
    yPercent: up ? -100 : 0,
    duration: reduce ? 0 : 0.55,
    stagger: reduce ? 0 : 0.025,
    ease: "expo.out",
    overwrite: true,
  });
}

export function VoltWave({
  brand = "VOLT",
  links = LINKS,
}: {
  brand?: string;
  links?: string[];
}) {
  return (
    <header className="flex w-full max-w-3xl flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#d8ff3e] px-5 py-3 text-black">
      <a
        href="#"
        className="cursor-pointer text-2xl font-black italic tracking-tighter"
      >
        {brand}
      </a>
      <nav aria-label="Primary" className="flex flex-wrap gap-1">
        {links.map((label) => (
          <a
            key={label}
            href={`#${label.toLowerCase()}`}
            aria-label={label}
            onPointerEnter={(e) => roll(e.currentTarget, true)}
            onPointerLeave={(e) => roll(e.currentTarget, false)}
            onFocus={(e) => roll(e.currentTarget, true)}
            onBlur={(e) => roll(e.currentTarget, false)}
            className="cursor-pointer rounded-full px-4 py-2 text-sm font-bold transition-colors duration-500 hover:bg-black hover:text-[#d8ff3e]"
          >
            <span aria-hidden className="flex h-5 overflow-hidden leading-5">
              {label.split("").map((char, i) => (
                <span key={i} data-letter className="relative block">
                  {char}
                  <span className="absolute left-0 top-full">{char}</span>
                </span>
              ))}
            </span>
          </a>
        ))}
      </nav>
    </header>
  );
}

export default VoltWave;
