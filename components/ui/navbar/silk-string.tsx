"use client";

import gsap from "gsap";

const LINKS = ["Work", "Services", "About", "Contact"];
const REST = "M0 8 Q50 8 100 8";
const still = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Each link sits on a string that bends with the cursor and springs back.
export function SilkString({
  brand = "Silk",
  links = LINKS,
}: {
  brand?: string;
  links?: string[];
}) {
  const bend = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (still()) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * 100;
    const y = 8 + ((e.clientY - box.top) / box.height - 0.5) * 22;
    gsap.to(e.currentTarget.querySelector("path"), {
      attr: { d: `M0 8 Q${x} ${y} 100 8` },
      duration: 0.35,
      ease: "power3.out",
      overwrite: true,
    });
  };

  const snap = (e: React.PointerEvent<HTMLAnchorElement>) => {
    gsap.to(e.currentTarget.querySelector("path"), {
      attr: { d: REST },
      duration: still() ? 0 : 1.2,
      ease: "elastic.out(1.1, 0.25)",
      overwrite: true,
    });
  };

  return (
    <header className="flex w-full max-w-3xl flex-wrap items-center justify-between gap-3 rounded-3xl bg-[#f4f1ff] px-6 py-3 text-[#1b1446] dark:bg-[#14112b] dark:text-[#ece9ff]">
      <a href="#" className="cursor-pointer text-lg font-bold tracking-tight">
        {brand}
      </a>
      <nav aria-label="Primary" className="flex flex-wrap gap-2">
        {links.map((label) => (
          <a
            key={label}
            href={`#${label.toLowerCase()}`}
            onPointerMove={bend}
            onPointerLeave={snap}
            className="group cursor-pointer px-3 pt-2 text-sm font-medium"
          >
            {label}
            <svg
              aria-hidden
              viewBox="0 0 100 16"
              preserveAspectRatio="none"
              className="h-4 w-full overflow-visible opacity-25 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              <path
                d={REST}
                fill="none"
                stroke="#6d4aff"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </a>
        ))}
      </nav>
    </header>
  );
}

export default SilkString;
