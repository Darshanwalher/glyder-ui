"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";

interface SmoothScrollProps {
  children: React.ReactNode;
  className?: string;
  /** When true, scopes smooth scrolling inside this element instead of the window. */
  scoped?: boolean;
  /** Show a thin cobalt scroll progress bar along the top edge. */
  showProgress?: boolean;
  lerp?: number;
}

export function SmoothScroll({
  children,
  className = "",
  scoped = false,
  showProgress = true,
  lerp = 0.1,
}: SmoothScrollProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return;

    const lenis = new Lenis(
      scoped && wrapperRef.current && contentRef.current
        ? {
            wrapper: wrapperRef.current,
            content: contentRef.current,
            lerp,
            smoothWheel: true,
          }
        : {
            lerp,
            smoothWheel: true,
          }
    );

    lenis.on("scroll", (e: Lenis) => {
      if (showProgress) {
        setProgress(Math.min(1, Math.max(0, e.progress)));
      }
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [scoped, showProgress, lerp]);

  if (scoped) {
    return (
      <div className="relative w-full overflow-hidden rounded-xl border border-border bg-surface">
        {showProgress && (
          <div className="h-1 w-full bg-surface-subtle">
            <div
              className="h-full bg-accent transition-[width] duration-75"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        )}
        <div
          ref={wrapperRef}
          className={`h-60 overflow-y-auto overscroll-contain ${className}`}
        >
          <div ref={contentRef}>{children}</div>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      {showProgress && (
        <div
          aria-hidden
          className="fixed left-0 top-0 z-50 h-0.5 bg-accent"
          style={{ width: `${progress * 100}%` }}
        />
      )}
      {children}
    </div>
  );
}
