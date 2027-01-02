"use client";

import { useState } from "react";
import { CopyButton } from "./copy-button";

interface InstallBlockProps {
  shadcnCmd: string;
  dependencies: string[];
}

export function InstallBlock({ shadcnCmd, dependencies }: InstallBlockProps) {
  const [mode, setMode] = useState<"cli" | "manual">("cli");
  const manualCmd =
    dependencies.length > 0
      ? `npm install ${dependencies.join(" ")}`
      : "No extra packages required";
  const activeCmd = mode === "cli" ? shadcnCmd : manualCmd;
  const canCopy = mode === "cli" || dependencies.length > 0;

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface-subtle/60 px-3 py-2">
        <div
          className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface p-0.5"
          role="tablist"
          aria-label="Install method"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "cli"}
            onClick={() => setMode("cli")}
            className={`rounded-md px-3 py-1 text-[13px] font-medium transition-colors ${
              mode === "cli"
                ? "bg-accent text-accent-fg"
                : "text-fg-muted hover:text-fg"
            }`}
          >
            CLI
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "manual"}
            onClick={() => setMode("manual")}
            className={`rounded-md px-3 py-1 text-[13px] font-medium transition-colors ${
              mode === "manual"
                ? "bg-accent text-accent-fg"
                : "text-fg-muted hover:text-fg"
            }`}
          >
            Manual
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {dependencies.length > 0 ? (
            dependencies.map((dep) => (
              <span
                key={dep}
                className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[12px] text-fg-muted"
              >
                {dep}
              </span>
            ))
          ) : (
            <span className="rounded-md border border-border bg-surface px-2 py-0.5 text-[12px] text-fg-muted">
              Zero dependencies
            </span>
          )}
          {canCopy && <CopyButton text={activeCmd} />}
        </div>
      </div>

      <div className="overflow-x-auto bg-[var(--code-bg)] px-4 py-3.5">
        <code className="whitespace-nowrap font-mono text-[13px] text-fg">
          {activeCmd}
        </code>
      </div>
    </div>
  );
}
