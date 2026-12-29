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

const dockItems = [
  { label: "Home", icon: Home },
  { label: "Explore", icon: Compass },
  { label: "Motion", icon: Sparkles },
  { label: "Layers", icon: Layers },
  { label: "Contact", icon: Mail },
];

function DockIcon({
  mouseX,
  label,
  icon: Icon,
}: {
  mouseX: MotionValue<number>;
  label: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
}) {
  const ref = useRef<HTMLButtonElement>(null);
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
    <motion.button
      ref={ref}
      type="button"
      aria-label={label}
      style={{ width: size, height: size }}
      whileTap={reduce ? undefined : { scale: 0.92 }}
      className="group relative flex shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-fg-muted shadow-xs transition-colors hover:border-accent-border hover:bg-accent hover:text-white"
    >
      <Icon className="h-[46%] w-[46%]" aria-hidden />
      <span
        aria-hidden
        className="pointer-events-none absolute -top-8 rounded-md bg-[#14163a] px-2 py-0.5 text-[11px] font-medium text-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        {label}
      </span>
    </motion.button>
  );
}

export function FloatingDock() {
  const mouseX = useMotionValue(Infinity);

  return (
    <nav
      aria-label="Floating dock navigation"
      onMouseMove={(e) => mouseX.set(e.clientX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className="inline-flex h-16 items-end gap-2.5 rounded-2xl border border-border bg-surface-subtle/80 px-3 pb-2.5 pt-2 backdrop-blur-md shadow-sm"
    >
      {dockItems.map((item) => (
        <DockIcon key={item.label} mouseX={mouseX} {...item} />
      ))}
    </nav>
  );
}
