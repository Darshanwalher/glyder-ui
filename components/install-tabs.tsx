"use client";

import { useState } from "react";
import { CopyButton } from "./copy-button";

interface InstallTabsProps {
  shadcnCmd: string;
  depsCmd?: string;
}

export function InstallTabs({ shadcnCmd, depsCmd }: InstallTabsProps) {
  const [mode, setMode] = useState<"cli" | "manual">("cli");
  const activeCmd = mode === "cli" ? shadcnCmd : depsCmd ?? "";

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      <div className="flex items-center justify-between gap-2 border-b border-border bg-surface-subtle/60 px-3 py-2">
        <div className="inline-flex items-center gap-1" role="tablist" aria-label="Install method">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "cli"}
            onClick={() => setMode("cli")}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
              mode === "cli"
                ? "bg-surface text-fg shadow-xs ring-1 ring-border"
                : "text-fg-muted hover:text-fg"
            }`}
          >
            shadcn CLI
          </button>
          {depsCmd && (
            <button
              type="button"
              role="tab"
              aria-selected={mode === "manual"}
              onClick={() => setMode("manual")}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                mode === "manual"
                  ? "bg-surface text-fg shadow-xs ring-1 ring-border"
                  : "text-fg-muted hover:text-fg"
              }`}
            >
              Manual
            </button>
          )}
        </div>
        <CopyButton text={activeCmd} />
      </div>

      <div className="overflow-x-auto bg-[var(--code-bg)] px-4 py-3">
        <code className="whitespace-nowrap font-mono text-[13px] text-fg">
          {activeCmd}
        </code>
      </div>
    </div>
  );
}
