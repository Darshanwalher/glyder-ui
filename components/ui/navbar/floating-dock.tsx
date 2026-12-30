"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  Compass,
  EnvelopeSimple,
  House,
  Sparkle,
  Stack,
} from "@phosphor-icons/react";

export interface DockItem {
  label: string;
  href: string;
  icon: React.ComponentType<{
    className?: string;
    weight?: "thin" | "light" | "regular" | "bold" | "fill" | "duotone";
    "aria-hidden"?: boolean;
  }>;
}

const defaultItems: DockItem[] = [
  { label: "Home", href: "/", icon: House },
  { label: "Explore", href: "/explore", icon: Compass },
  { label: "Motion", href: "/motion", icon: Sparkle },
  { label: "Layers", href: "/layers", icon: Stack },
  { label: "Contact", href: "/contact", icon: EnvelopeSimple },
];

function DockIcon({
  mouseX,
  active,
  label,
  href,
  icon: Icon,
}: DockItem & { mouseX: MotionValue<number>; active: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return Infinity;
    return val - bounds.x - bounds.width / 2;
  });
  const targetSize = useTransform(
    distance,
    [-140, 0, 140],
    reduce ? [44, 44, 44] : [44, 68, 44]
  );
  const size = useSpring(targetSize, { stiffness: 300, damping: 22, mass: 0.4 });

  return (
    <motion.a
      ref={ref}
      href={href}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      style={{ width: size, height: size }}
      whileTap={reduce ? undefined : { scale: 0.9 }}
      className={`group relative flex shrink-0 items-center justify-center rounded-[30%] border shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_16px_-10px_rgba(0,0,0,0.4)] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_8px_18px_-10px_rgba(0,0,0,0.9)] dark:focus-visible:outline-white ${
        active
          ? "border-zinc-800 bg-gradient-to-b from-zinc-700 to-zinc-950 text-white dark:border-white dark:from-white dark:to-zinc-300 dark:text-zinc-950"
          : "border-zinc-200 bg-gradient-to-b from-white to-zinc-100 text-zinc-600 hover:text-zinc-950 dark:border-white/10 dark:from-zinc-800 dark:to-zinc-900 dark:text-zinc-400 dark:hover:text-white"
      }`}
    >
      <Icon
        className="h-[46%] w-[46%] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110 motion-reduce:transition-none"
        weight="duotone"
        aria-hidden
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -top-10 translate-y-1.5 scale-90 whitespace-nowrap rounded-full border border-white/10 bg-zinc-950/90 px-3 py-1 text-[11px] font-medium text-white opacity-0 shadow-xl backdrop-blur transition-all duration-200 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100 motion-reduce:transition-none dark:bg-white/95 dark:text-zinc-950"
      >
        {label}
      </span>
      {active && (
        <span
          aria-hidden
          className="absolute -bottom-[7px] h-1 w-1 rounded-full bg-zinc-950 dark:bg-white"
        />
      )}
    </motion.a>
  );
}

export function FloatingDock({
  items = defaultItems,
  ariaLabel = "Floating dock navigation",
}: {
  items?: DockItem[];
  ariaLabel?: string;
}) {
  const mouseX = useMotionValue(Infinity);
  const glowX = useMotionValue(-200);
  const glow = useMotionTemplate`radial-gradient(120px circle at ${glowX}px 0px, rgba(161,161,170,0.28), transparent 70%)`;
  const [path, setPath] = useState<string | null>(null);

  useEffect(() => setPath(window.location.pathname), []);

  return (
    <nav
      aria-label={ariaLabel}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        mouseX.set(e.clientX);
        glowX.set(e.clientX - e.currentTarget.getBoundingClientRect().x);
      }}
      onPointerLeave={() => {
        mouseX.set(Infinity);
        glowX.set(-200);
      }}
      className="relative inline-flex h-[72px] items-end gap-2 rounded-[26px] border border-zinc-200 bg-white/70 px-3 pb-3 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150 sm:gap-2.5 sm:px-3.5 dark:border-white/10 dark:bg-zinc-950/70 dark:shadow-[0_30px_60px_-25px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.1)]"
    >
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{ background: glow }}
      />
      {items.map((item) => (
        <DockIcon
          key={`${item.label}-${item.href}`}
          mouseX={mouseX}
          active={path === item.href}
          {...item}
        />
      ))}
    </nav>
  );
}