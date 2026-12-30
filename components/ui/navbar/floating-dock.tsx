"use client";

import { useRef } from "react";
import {
  motion,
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
  label,
  href,
  icon: Icon,
}: DockItem & { mouseX: MotionValue<number> }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return Infinity;
    return val - bounds.x - bounds.width / 2;
  });

  const targetSize = useTransform(
    distance,
    [-130, 0, 130],
    reduce ? [44, 44, 44] : [44, 64, 44]
  );
  const size = useSpring(targetSize, { stiffness: 280, damping: 20, mass: 0.45 });

  return (
    <motion.a
      ref={ref}
      href={href}
      aria-label={label}
      style={{ width: size, height: size }}
      whileTap={reduce ? undefined : { scale: 0.92 }}
      className="group relative flex shrink-0 items-center justify-center rounded-2xl border border-zinc-200/90 bg-white text-zinc-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_4px_12px_-6px_rgba(0,0,0,0.18)] transition-colors duration-200 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_4px_14px_-6px_rgba(0,0,0,0.7)] dark:hover:border-white dark:hover:bg-white dark:hover:text-zinc-950 dark:focus-visible:outline-white"
    >
      <Icon className="h-[46%] w-[46%]" weight="duotone" aria-hidden />
      <span
        aria-hidden
        className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-[11px] font-medium tracking-tight text-white opacity-0 shadow-lg transition-all duration-150 group-hover:-translate-y-0.5 group-hover:opacity-100 group-focus-visible:opacity-100 dark:border-zinc-200 dark:bg-white dark:text-zinc-950"
      >
        {label}
      </span>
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

  return (
    <nav
      aria-label={ariaLabel}
      onMouseMove={(e) => mouseX.set(e.clientX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className="inline-flex h-[70px] items-end gap-2.5 overflow-visible rounded-3xl border border-zinc-200/90 bg-white/75 px-3.5 pb-2.5 pt-2 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl dark:border-zinc-800/90 dark:bg-zinc-950/75 dark:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.06)]"
    >
      {items.map((item) => (
        <DockIcon
          key={`${item.label}-${item.href}`}
          mouseX={mouseX}
          {...item}
        />
      ))}
    </nav>
  );
}
