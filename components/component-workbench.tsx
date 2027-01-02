"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  ArrowCounterClockwise,
  ArrowsInSimple,
  ArrowsOutSimple,
  Code,
  Desktop,
  DeviceMobile,
  DeviceTablet,
  Eye,
} from "@phosphor-icons/react";

gsap.registerPlugin(useGSAP);

type ViewportMode = "desktop" | "tablet" | "mobile";
type BackdropMode = "dots" | "grid" | "plain";

const VIEWPORT_WIDTH: Record<ViewportMode, string> = {
  desktop: "100%",
  tablet: "768px",
  mobile: "390px",
};

interface ComponentWorkbenchProps {
  preview: React.ReactNode;
  codeNode: React.ReactNode;
}

export function ComponentWorkbench({
  preview,
  codeNode,
}: ComponentWorkbenchProps) {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [backdrop, setBackdrop] = useState<BackdropMode>("dots");
  const [fullscreen, setFullscreen] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  const rootRef = useRef<HTMLElement>(null);
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabPillRef = useRef<HTMLSpanElement>(null);
  const stageFrameRef = useRef<HTMLDivElement>(null);

  // Slide active Preview/Code tab pill
  useGSAP(
    () => {
      const list = tabListRef.current;
      const pill = tabPillRef.current;
      if (!list || !pill) return;
      const activeBtn = list.querySelector<HTMLElement>(
        `[data-tab="${tab}"]`
      );
      if (!activeBtn) return;

      const x = activeBtn.offsetLeft;
      const width = activeBtn.offsetWidth;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(pill, { x, width });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(pill, { x, width, duration: 0.35, ease: "power3.out" });
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [tab] }
  );

  // Smooth stage width resize (desktop / tablet / mobile)
  useGSAP(
    () => {
      const frame = stageFrameRef.current;
      if (!frame || tab !== "preview") return;

      const targetWidth = VIEWPORT_WIDTH[viewport];
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(frame, { width: targetWidth });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(frame, {
          width: targetWidth,
          duration: 0.45,
          ease: "expo.out",
        });
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [viewport, tab] }
  );

  // Escape exits fullscreen
  useEffect(() => {
    if (!fullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [fullscreen]);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      setTab((prev) => (prev === "preview" ? "code" : "preview"));
    }
  };

  const backdropStyle: React.CSSProperties =
    backdrop === "dots"
      ? {
          backgroundImage:
            "radial-gradient(color-mix(in srgb, var(--border-strong) 65%, transparent) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }
      : backdrop === "grid"
      ? {
          backgroundImage:
            "linear-gradient(color-mix(in srgb, var(--border) 75%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--border) 75%, transparent) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }
      : {};

  return (
    <section
      ref={rootRef}
      aria-label="Component preview and source code"
      className={
        fullscreen
          ? "fixed inset-4 z-50 flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow)]"
          : "min-w-0 overflow-hidden rounded-2xl border border-border bg-surface"
      }
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-subtle/60 px-3 py-2">
        {/* Preview / Code tabs with sliding GSAP pill */}
        <div
          ref={tabListRef}
          role="tablist"
          aria-label="View mode"
          onKeyDown={handleTabKeyDown}
          className="relative inline-flex items-center rounded-lg border border-border bg-surface-subtle p-0.5"
        >
          <span
            ref={tabPillRef}
            aria-hidden
            className="pointer-events-none absolute bottom-0.5 left-0 top-0.5 rounded-md bg-surface ring-1 ring-border"
          />
          {(
            [
              { id: "preview", label: "Preview", icon: Eye },
              { id: "code", label: "Code", icon: Code },
            ] as const
          ).map(({ id, label, icon: Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                data-tab={id}
                id={`tab-${id}`}
                aria-selected={active}
                aria-controls={`panel-${id}`}
                onClick={() => setTab(id)}
                className={`relative z-10 inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors ${
                  active ? "text-fg" : "text-fg-muted hover:text-fg"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Stage controls */}
        {tab === "preview" && (
          <div className="flex flex-wrap items-center gap-1.5">
            {/* Backdrop selector */}
            <div
              className="hidden items-center gap-0.5 rounded-lg border border-border bg-surface p-0.5 md:inline-flex"
              role="group"
              aria-label="Preview background"
            >
              {(["dots", "grid", "plain"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setBackdrop(mode)}
                  aria-pressed={backdrop === mode}
                  className={`rounded-md px-2 py-1 text-[12px] font-medium capitalize transition-colors ${
                    backdrop === mode
                      ? "bg-accent-soft text-accent"
                      : "text-fg-muted hover:text-fg"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>

            {/* Viewport width selector */}
            <div
              className="hidden items-center gap-0.5 rounded-lg border border-border bg-surface p-0.5 sm:inline-flex"
              role="group"
              aria-label="Preview width"
            >
              {(
                [
                  { id: "desktop", label: "Desktop", icon: Desktop },
                  { id: "tablet", label: "Tablet", icon: DeviceTablet },
                  { id: "mobile", label: "Mobile", icon: DeviceMobile },
                ] as const
              ).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setViewport(id)}
                  aria-label={`${label} preview width`}
                  aria-pressed={viewport === id}
                  title={`${label} width`}
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors ${
                    viewport === id
                      ? "bg-accent-soft text-accent"
                      : "text-fg-muted hover:text-fg"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden />
                </button>
              ))}
            </div>

            {/* Replay */}
            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              aria-label="Replay component animation"
              title="Replay"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 text-[13px] font-medium text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
            >
              <ArrowCounterClockwise className="h-3.5 w-3.5" aria-hidden />
              <span className="hidden sm:inline">Replay</span>
            </button>

            {/* Fullscreen */}
            <button
              type="button"
              onClick={() => setFullscreen((prev) => !prev)}
              aria-label={fullscreen ? "Exit fullscreen" : "Open fullscreen"}
              title={fullscreen ? "Exit fullscreen (Esc)" : "Fullscreen"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
            >
              {fullscreen ? (
                <ArrowsInSimple className="h-3.5 w-3.5" aria-hidden />
              ) : (
                <ArrowsOutSimple className="h-3.5 w-3.5" aria-hidden />
              )}
            </button>
          </div>
        )}
      </div>

      {/* Panels */}
      {tab === "preview" ? (
        <div
          id="panel-preview"
          role="tabpanel"
          aria-labelledby="tab-preview"
          className={`relative flex items-center justify-center overflow-x-auto overflow-y-auto bg-bg p-6 sm:p-10 ${
            fullscreen ? "flex-1" : "min-h-[520px]"
          }`}
          style={backdropStyle}
        >
          <div
            ref={stageFrameRef}
            key={replayKey}
            className={`relative flex min-w-0 max-w-full items-center justify-center ${
              viewport === "desktop"
                ? "w-full py-6"
                : "rounded-xl border border-border-strong bg-surface p-5"
            }`}
          >
            {preview}
          </div>
        </div>
      ) : (
        <div
          id="panel-code"
          role="tabpanel"
          aria-labelledby="tab-code"
          className={`min-w-0 overflow-hidden ${fullscreen ? "flex-1" : ""}`}
        >
          {codeNode}
        </div>
      )}
    </section>
  );
}
