"use client";

import { useState } from "react";
import { Check, Copy } from "@phosphor-icons/react";

interface CopyButtonProps {
  text: string;
  label?: string;
  variant?: "primary" | "subtle";
}

export function CopyButton({
  text,
  label = "Copy",
  variant = "subtle",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const base =
    "inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors";
  const styles =
    variant === "primary"
      ? "bg-accent text-accent-fg hover:bg-accent-hover"
      : "border border-border bg-surface text-fg-muted hover:border-border-strong hover:text-fg";

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Copied to clipboard" : `${label} to clipboard`}
      className={`${base} ${styles}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-fg" aria-hidden />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
