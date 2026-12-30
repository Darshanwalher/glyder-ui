"use client";

import { useState } from "react";
import {
  ArrowCounterClockwise,
  Code,
  Desktop,
  DeviceMobile,
  Eye,
} from "@phosphor-icons/react";

interface ComponentWorkbenchProps {
  preview: React.ReactNode;
  codeNode: React.ReactNode;
}

export function ComponentWorkbench({
  preview,
  codeNode,
}: ComponentWorkbenchProps) {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [replayKey, setReplayKey] = useState(0);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      setTab((prev) => (prev === "preview" ? "code" : "preview"));
    }
  };

  return (
    <section
      aria-label="Component preview and source code"
      className="min-w-0 overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_12px_40px_-24px_var(--shadow)] transition-colors duration-200"
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface-subtle/60 px-4 py-2.5">
        <div
          role="tablist"
          aria-label="View mode"
          onKeyDown={handleTabKeyDown}
          className="inline-flex items-center gap-1 rounded-xl border border-border bg-surface-subtle p-1"
        >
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
                id={`tab-${id}`}
                aria-selected={active}
                aria-controls={`panel-${id}`}
                onClick={() => setTab(id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 ${
                  active
                    ? "bg-surface text-fg shadow-xs ring-1 ring-border"
                    : "text-fg-muted hover:text-fg"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {tab === "preview" && (
          <div className="flex items-center gap-2">
            <div
              className="hidden items-center gap-0.5 rounded-xl border border-border bg-surface p-0.5 sm:inline-flex"
              role="group"
              aria-label="Preview width"
            >
              <button
                type="button"
                onClick={() => setViewport("desktop")}
                aria-label="Desktop preview width"
                aria-pressed={viewport === "desktop"}
                title="Desktop width"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                  viewport === "desktop"
                    ? "bg-accent-soft text-accent"
                    : "text-fg-muted hover:text-fg"
                }`}
              >
                <Desktop className="h-3.5 w-3.5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => setViewport("mobile")}
                aria-label="Mobile preview width"
                aria-pressed={viewport === "mobile"}
                title="Mobile width (375px)"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                  viewport === "mobile"
                    ? "bg-accent-soft text-accent"
                    : "text-fg-muted hover:text-fg"
                }`}
              >
                <DeviceMobile className="h-3.5 w-3.5" aria-hidden />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              aria-label="Replay component animation"
              title="Replay"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-border bg-surface px-3 text-xs font-medium text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
            >
              <ArrowCounterClockwise className="h-3.5 w-3.5" aria-hidden />
              <span className="hidden sm:inline">Replay</span>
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
          className="relative flex min-h-[420px] items-center justify-center overflow-hidden overscroll-contain p-6 sm:min-h-[480px] sm:p-10"
          style={{
            backgroundImage:
              "radial-gradient(color-mix(in srgb, var(--border-strong) 55%, transparent) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        >
          <div
            key={replayKey}
            className={`relative flex min-w-0 items-center justify-center transition-all duration-200 ${
              viewport === "mobile"
                ? "w-[360px] max-w-full overflow-hidden rounded-2xl border border-border-strong bg-surface p-5 shadow-lg"
                : "w-full max-w-4xl py-8"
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
          className="min-w-0 overflow-hidden"
        >
          {codeNode}
        </div>
      )}
    </section>
  );
}
