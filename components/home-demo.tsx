"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowCounterClockwise } from "@phosphor-icons/react";
import { CardTilt } from "./ui/cards/card-tilt";
import { MagneticButton } from "./ui/buttons/magnetic-button";
import { NavbarHighlight } from "./ui/navbar/navbar-highlight";
import { SilkRise } from "./ui/text/silk-rise";

gsap.registerPlugin(useGSAP);

const demos = [
  {
    id: "tilt",
    label: "Tilt",
    hint: "Move your cursor across the card",
    render: () => (
      <CardTilt>
        <p className="text-[12px] font-medium uppercase tracking-wider opacity-75">
          Interactive
        </p>
        <p className="mt-2 text-lg font-semibold leading-snug">
          Spring-damped perspective
        </p>
      </CardTilt>
    ),
  },
  {
    id: "magnetic",
    label: "Magnetic",
    hint: "Hover around the button",
    render: () => <MagneticButton>Hover me</MagneticButton>,
  },
  {
    id: "highlight",
    label: "Highlight",
    hint: "Move across links or use Tab",
    render: () => <NavbarHighlight />,
  },
  {
    id: "reveal",
    label: "Reveal",
    hint: "Press replay to run the stagger again",
    render: () => (
      <SilkRise text="Words rise into place" className="text-center text-3xl" />
    ),
  },
] as const;

export function HomeDemo() {
  const [activeId, setActiveId] = useState<(typeof demos)[number]["id"]>("tilt");
  const [replayKey, setReplayKey] = useState(0);
  const active = demos.find((d) => d.id === activeId) ?? demos[0];

  const tabListRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const list = tabListRef.current;
      const pill = pillRef.current;
      if (!list || !pill) return;
      const btn = list.querySelector<HTMLElement>(`[data-demo-tab="${activeId}"]`);
      if (!btn) return;

      const x = btn.offsetLeft;
      const width = btn.offsetWidth;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(pill, { x, width });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(pill, { x, width, duration: 0.35, ease: "power3.out" });
      });

      return () => mm.revert();
    },
    { scope: tabListRef, dependencies: [activeId] }
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="flex items-center justify-between gap-2 border-b border-border bg-surface-subtle/60 px-3 py-2">
        <div
          ref={tabListRef}
          role="tablist"
          aria-label="Live demo components"
          className="relative inline-flex flex-wrap items-center rounded-lg border border-border bg-surface-subtle p-0.5"
        >
          <span
            ref={pillRef}
            aria-hidden
            className="pointer-events-none absolute bottom-0.5 left-0 top-0.5 rounded-md bg-surface ring-1 ring-border"
          />
          {demos.map((demo) => {
            const isSelected = demo.id === active.id;
            return (
              <button
                key={demo.id}
                type="button"
                role="tab"
                data-demo-tab={demo.id}
                aria-selected={isSelected}
                onClick={() => {
                  setActiveId(demo.id);
                  setReplayKey((k) => k + 1);
                }}
                className={`relative z-10 rounded-md px-2.5 py-1 text-[13px] font-medium transition-colors ${
                  isSelected ? "text-fg" : "text-fg-muted hover:text-fg"
                }`}
              >
                {demo.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setReplayKey((k) => k + 1)}
          aria-label="Replay demo animation"
          title="Replay"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
        >
          <ArrowCounterClockwise className="h-3.5 w-3.5" aria-hidden />
        </button>
      </div>

      <div
        className="grid min-h-[300px] place-items-center overflow-hidden bg-bg p-6 sm:min-h-[340px] sm:p-8"
        style={{
          backgroundImage:
            "radial-gradient(color-mix(in srgb, var(--border-strong) 55%, transparent) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      >
        <div
          key={`${active.id}-${replayKey}`}
          className="flex w-full items-center justify-center"
        >
          {active.render()}
        </div>
      </div>

      <div className="border-t border-border bg-surface-subtle/40 px-4 py-2 text-center text-[13px] text-fg-muted">
        {active.hint}
      </div>
    </div>
  );
}
