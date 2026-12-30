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
import { Compass, Home, Layers, Mail, Sparkles } from "lucide-react";

export interface DockItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
}

const defaultItems: DockItem[] = [
  { label: "Home", href: "/", icon: Home },
  { label: "Explore", href: "/explore", icon: Compass },
  { label: "Motion", href: "/motion", icon: Sparkles },
  { label: "Layers", href: "/layers", icon: Layers },
  { label: "Contact", href: "/contact", icon: Mail },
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
    [-120, 0, 120],
    reduce ? [42, 42, 42] : [42, 62, 42]
  );
  const size = useSpring(targetSize, { stiffness: 260, damping: 18, mass: 0.4 });

  return (
    <motion.a
      ref={ref}
      href={href}
      aria-label={label}
      style={{ width: size, height: size }}
      whileTap={reduce ? undefined : { scale: 0.92 }}
      className="group relative flex shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 shadow-xs transition-colors hover:border-[#2b3bd6]/40 hover:bg-[#2b3bd6] hover:text-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-[#2b3bd6] dark:hover:text-white"
    >
      <Icon className="h-[46%] w-[46%]" aria-hidden />
      <span
        aria-hidden
        className="pointer-events-none absolute -top-8 whitespace-nowrap rounded-md bg-[#14163a] px-2 py-0.5 text-[11px] font-medium text-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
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
      className="inline-flex h-[68px] items-end gap-2.5 overflow-visible rounded-2xl border border-zinc-200 bg-zinc-100/80 px-3 pb-2.5 pt-2 shadow-sm backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/80"
    >
      {items.map((item) => (
        <DockIcon key={`${item.label}-${item.href}`} mouseX={mouseX} {...item} />
      ))}
    </nav>
  );
}
