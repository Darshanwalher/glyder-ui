"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Lightning, Sparkle, Stack } from "@phosphor-icons/react";

export interface BentoGlowItem {
  id: string;
  title: string;
  description: string;
  badge?: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  spanClassName?: string;
}

const defaultItems: BentoGlowItem[] = [
  {
    id: "springs",
    title: "Spring physics",
    description: "Transform-based motion with calm, damped curves.",
    badge: "Motion",
    icon: Lightning,
    spanClassName: "sm:col-span-2",
  },
  {
    id: "themes",
    title: "Theme ready",
    description: "Standard Tailwind utilities for light and dark mode.",
    badge: "Light / Dark",
    icon: Stack,
    spanClassName: "",
  },
  {
    id: "ownership",
    title: "Copy & own",
    description: "Install clean source files directly into your project.",
    badge: "shadcn CLI",
    icon: Sparkle,
    spanClassName: "sm:col-span-3",
  },
];

export function BentoGlowGrid({
  items = defaultItems,
}: {
  items?: BentoGlowItem[];
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const reduce = useReducedMotion();

  return (
    <div className="grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
      {items.map((card) => {
        const Icon = card.icon;
        const isActive = hovered === card.id;
        return (
          <motion.div
            key={card.id}
            onPointerEnter={() => setHovered(card.id)}
            onPointerLeave={() => setHovered(null)}
            whileHover={reduce ? undefined : { y: -3 }}
            transition={{ type: "spring", stiffness: 360, damping: 26 }}
            className={`relative overflow-hidden rounded-2xl border bg-white p-4 transition-colors dark:bg-zinc-900 ${
              card.spanClassName ?? ""
            } ${
              isActive
                ? "border-[#2b3bd6]/40 shadow-sm dark:border-[#2b3bd6]/60"
                : "border-zinc-200 dark:border-zinc-800"
            }`}
          >
            <div
              aria-hidden
              className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#2b3bd6]/15 blur-2xl transition-opacity duration-300 ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            />

            <div className="relative flex items-start justify-between gap-2">
              <span
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                  isActive
                    ? "bg-[#2b3bd6] text-white"
                    : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden />
              </span>
              {card.badge && (
                <span className="font-mono text-[11px] font-medium text-[#2b3bd6] dark:text-[#8b98ff]">
                  {card.badge}
                </span>
              )}
            </div>

            <h3 className="relative mt-4 text-sm font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              {card.title}
            </h3>
            <p className="relative mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              {card.description}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}
