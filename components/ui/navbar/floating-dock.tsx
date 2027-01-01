"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  motion,
  useAnimationControls,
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

const SPRING = { stiffness: 260, damping: 26, mass: 0.5 };

function DockIcon({
  mouseX,
  active,
  dotId,
  onSelect,
  label,
  href,
  icon: Icon,
}: DockItem & {
  mouseX: MotionValue<number>;
  active: boolean;
  dotId: string;
  onSelect: () => void;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const bounce = useAnimationControls();

  const distance = useTransform(mouseX, (x) => {
    const box = ref.current?.getBoundingClientRect();
    return box ? x - box.x - box.width / 2 : Infinity;
  });
  // Five stops give a rounder magnification curve than three.
  const target = useTransform(
    distance,
    [-150, -75, 0, 75, 150],
    reduce ? [44, 44, 44, 44, 44] : [44, 54, 68, 54, 44]
  );
  const size = useSpring(target, SPRING);

  return (
    <motion.a
      ref={ref}
      href={href}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      style={{ width: size, height: size }}
      whileTap={reduce ? undefined : { scale: 0.92 }}
      onClick={() => {
        onSelect();
        if (!reduce) {
          bounce.start({
            y: [0, -12, 0, -4, 0],
            transition: { duration: 0.6, ease: "easeOut" },
          });
        }
      }}
      // Keyboard users get the same magnification as mouse users.
      onFocus={(e) => {
        if (!e.currentTarget.matches(":focus-visible")) return;
        const box = e.currentTarget.getBoundingClientRect();
        mouseX.set(box.x + box.width / 2);
      }}
      onBlur={() => mouseX.set(Infinity)}
      className={`group relative flex shrink-0 cursor-pointer items-center justify-center rounded-[30%] border shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_16px_-10px_rgba(0,0,0,0.4)] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b3bd6] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_8px_18px_-10px_rgba(0,0,0,0.9)] ${
        active
          ? "border-[#2b3bd6] bg-gradient-to-b from-[#5363ee] to-[#2b3bd6] text-white"
          : "border-zinc-200 bg-gradient-to-b from-white to-zinc-100 text-zinc-600 hover:text-[#2b3bd6] dark:border-white/10 dark:from-zinc-800 dark:to-zinc-900 dark:text-zinc-400 dark:hover:text-white"
      }`}
    >
      <motion.span animate={bounce} className="flex h-full w-full items-center justify-center">
        <Icon
          className="h-[46%] w-[46%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:scale-110 motion-reduce:transition-none"
          weight={active ? "fill" : "duotone"}
          aria-hidden
        />
      </motion.span>
      <span
        aria-hidden
        className="pointer-events-none absolute -top-10 translate-y-2 scale-90 whitespace-nowrap rounded-full bg-zinc-950/90 px-3 py-1 text-[11px] font-medium text-white opacity-0 shadow-xl backdrop-blur transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100 motion-reduce:transition-none dark:bg-white/95 dark:text-zinc-950"
      >
        {label}
      </span>
      {active && (
        <motion.span
          aria-hidden
          layoutId={dotId}
          transition={reduce ? { duration: 0 } : SPRING}
          className="absolute -bottom-[8px] h-1 w-4 rounded-full bg-[#2b3bd6] dark:bg-[#8b98ff]"
        />
      )}
    </motion.a>
  );
}

export function FloatingDock({
  items = defaultItems,
  ariaLabel = "Floating dock navigation",
  activeHref,
}: {
  items?: DockItem[];
  ariaLabel?: string;
  /** Pass your router's current path to control the active item. */
  activeHref?: string;
}) {
  const mouseX = useMotionValue(Infinity);
  const glowX = useMotionValue(-200);
  const glow = useMotionTemplate`radial-gradient(130px circle at ${glowX}px 0px, rgba(83,99,238,0.22), transparent 70%)`;
  const [path, setPath] = useState<string | null>(null);
  const dotId = useId();

  useEffect(() => {
    const sync = () => setPath(window.location.pathname);
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const current = activeHref ?? path;

  return (
    <nav
      aria-label={ariaLabel}
      onPointerMove={(e) => {
        if (e.pointerType === "touch") return;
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
          {...item}
          mouseX={mouseX}
          dotId={dotId}
          active={current === item.href}
          onSelect={() => setPath(item.href)}
        />
      ))}
    </nav>
  );
}