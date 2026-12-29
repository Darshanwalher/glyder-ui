"use client";

import { useState } from "react";
import { Monitor, RotateCcw, Smartphone } from "lucide-react";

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
      className="min-w-0 overflow-hidden rounded-xl border border-border bg-surface transition-colors duration-200"
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-subtle/60 px-3 py-2">
        <div
          role="tablist"
          aria-label="View mode"
          onKeyDown={handleTabKeyDown}
          className="inline-flex items-center gap-1 rounded-lg bg-surface-subtle p-0.5 ring-1 ring-border"
        >
          {(["preview", "code"] as const).map((mode) => {
            const active = tab === mode;
            return (
              <button
                key={mode}
                type="button"
                role="tab"
                id={`tab-${mode}`}
                aria-selected={active}
                aria-controls={`panel-${mode}`}
                onClick={() => setTab(mode)}
                className={`rounded-md px-3 py-1 text-xs font-semibold capitalize transition-colors ${
                  active
                    ? "bg-surface text-fg shadow-xs"
                    : "text-fg-muted hover:text-fg"
                }`}
              >
                {mode}
              </button>
            );
          })}
        </div>

        {tab === "preview" && (
          <div className="flex items-center gap-1.5">
            <div
              className="hidden items-center gap-0.5 rounded-lg border border-border bg-surface p-0.5 sm:inline-flex"
              role="group"
              aria-label="Preview width"
            >
              <button
                type="button"
                onClick={() => setViewport("desktop")}
                aria-label="Desktop preview width"
                aria-pressed={viewport === "desktop"}
                title="Desktop width"
                className={`inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors ${
                  viewport === "desktop"
                    ? "bg-accent-soft text-accent"
                    : "text-fg-muted hover:text-fg"
                }`}
              >
                <Monitor className="h-3.5 w-3.5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => setViewport("mobile")}
                aria-label="Mobile preview width"
                aria-pressed={viewport === "mobile"}
                title="Mobile width (375px)"
                className={`inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors ${
                  viewport === "mobile"
                    ? "bg-accent-soft text-accent"
                    : "text-fg-muted hover:text-fg"
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" aria-hidden />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              aria-label="Replay component animation"
              title="Replay"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 text-xs font-medium text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden />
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
          className="relative flex min-h-[280px] items-center justify-center overflow-hidden overscroll-contain p-4 sm:min-h-[320px] sm:p-8"
          style={{
            backgroundImage:
              "radial-gradient(color-mix(in srgb, var(--border-strong) 50%, transparent) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        >
          <div
            key={replayKey}
            className={`relative flex min-w-0 items-center justify-center overflow-hidden transition-all duration-200 ${
              viewport === "mobile"
                ? "w-[340px] max-w-full rounded-2xl border border-border-strong bg-surface p-5 shadow-md"
                : "w-full"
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
          className="min-w-0 max-h-[520px] overflow-auto"
        >
          {codeNode}
        </div>
      )}
    </section>
  );
}
