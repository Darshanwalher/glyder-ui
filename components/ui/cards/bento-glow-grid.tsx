"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Layers, Sparkles, Zap } from "lucide-react";

const cards = [
  {
    id: "speed",
    title: "60fps springs",
    description: "Hardware-accelerated transforms with calm damping curves.",
    metric: "0.9ms",
    icon: Zap,
    span: "sm:col-span-2",
  },
  {
    id: "tokens",
    title: "Token ready",
    description: "Drops right into light and dark Tailwind v4 themes.",
    metric: "2 modes",
    icon: Layers,
    span: "",
  },
  {
    id: "copy",
    title: "Copy & own",
    description: "No locked runtime—install clean source files via shadcn CLI.",
    metric: "1 cmd",
    icon: Sparkles,
    span: "sm:col-span-3",
  },
] as const;

export function BentoGlowGrid() {
  const [hovered, setHovered] = useState<string | null>(null);
  const reduce = useReducedMotion();

  return (
    <div className="grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon;
        const isActive = hovered === card.id;
        return (
          <motion.div
            key={card.id}
            onPointerEnter={() => setHovered(card.id)}
            onPointerLeave={() => setHovered(null)}
            whileHover={reduce ? undefined : { y: -3 }}
            transition={{ type: "spring", stiffness: 360, damping: 26 }}
            className={`relative overflow-hidden rounded-2xl border p-4 transition-colors ${
              card.span
            } ${
              isActive
                ? "border-accent-border bg-surface shadow-sm"
                : "border-border bg-surface"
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
                    ? "bg-accent text-white"
                    : "bg-surface-subtle text-fg-muted"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden />
              </span>
              <span className="font-mono text-[11px] font-medium text-accent">
                {card.metric}
              </span>
            </div>

            <h3 className="relative mt-4 text-sm font-bold tracking-tight text-fg">
              {card.title}
            </h3>
            <p className="relative mt-1 text-xs leading-relaxed text-fg-muted">
              {card.description}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}
