"use client";

import { useEffect, useRef, useState } from "react";

interface LazyPreviewProps {
  children: React.ReactNode;
  label?: string;
}

/**
 * Mounts a live component preview only when its card is near the viewport,
 * and unmounts it when scrolled far away so 40+ cards stay smooth.
 */
export function LazyPreview({ children, label }: LazyPreviewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      {
        rootMargin: "320px 0px",
        threshold: 0,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative grid h-56 place-items-center overflow-hidden rounded-t-xl border-b border-border bg-bg p-4"
      style={{
        backgroundImage:
          "radial-gradient(color-mix(in srgb, var(--border-strong) 55%, transparent) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      {visible ? (
        <div className="flex w-full items-center justify-center">
          {children}
        </div>
      ) : (
        <span className="text-[12px] text-fg-muted">
          {label ? `${label} preview` : "Loading preview…"}
        </span>
      )}
    </div>
  );
}
