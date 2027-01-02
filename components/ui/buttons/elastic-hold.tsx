"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export type ElasticHoldVariant = "default" | "accent" | "destructive";

export interface ElasticHoldProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  /** Idle label prompting the user to hold. @default "Hold to confirm" */
  label?: string;
  /** Label shown briefly once the hold completes. @default "Confirmed" */
  confirmedLabel?: string;
  /** Duration in milliseconds required to complete the hold. @default 1200 */
  duration?: number;
  /** Delay in milliseconds before resetting back to idle. @default 1800 */
  resetDelay?: number;
  /** Visual color scheme. @default "default" */
  variant?: ElasticHoldVariant;
  /** Callback fired once the hold reaches 100%. */
  onConfirm?: () => void;
}

const REDUCE = "(prefers-reduced-motion: reduce)";

const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

const VARIANT_STYLES: Record<
  ElasticHoldVariant,
  {
    shell: string;
    fill: string;
    activeText: string;
    ring: string;
    activeRing: string;
    spark: string;
    confirmedBg: string;
  }
> = {
  default: {
    shell:
      "border border-zinc-900/15 bg-white text-zinc-950 shadow-[0_14px_30px_-16px_rgba(11,11,20,0.28)] dark:border-white/15 dark:bg-zinc-950 dark:text-white",
    fill: "bg-zinc-950 dark:bg-white",
    activeText: "text-white dark:text-zinc-950",
    ring: "stroke-[#2b3bd6] dark:stroke-[#93a0ff]",
    activeRing: "stroke-[#93a0ff] dark:stroke-[#2b3bd6]",
    spark: "bg-[#2b3bd6] dark:bg-[#93a0ff]",
    confirmedBg: "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950",
  },
  accent: {
    shell:
      "border border-[#2b3bd6]/30 bg-[#f2f4ff] text-[#1f2cb3] shadow-[0_16px_34px_-16px_rgba(43,59,214,0.38)] dark:border-[#6372ff]/35 dark:bg-[#0d1026] dark:text-[#c7ceff]",
    fill: "bg-[#2b3bd6]",
    activeText: "text-white",
    ring: "stroke-[#2b3bd6] dark:stroke-[#93a0ff]",
    activeRing: "stroke-white",
    spark: "bg-[#7c88ff]",
    confirmedBg: "bg-[#2b3bd6] text-white",
  },
  destructive: {
    shell:
      "border border-red-500/30 bg-white text-red-600 shadow-[0_14px_30px_-16px_rgba(220,38,38,0.28)] dark:border-red-500/35 dark:bg-zinc-950 dark:text-red-400",
    fill: "bg-red-600",
    activeText: "text-white",
    ring: "stroke-red-500",
    activeRing: "stroke-white",
    spark: "bg-red-500",
    confirmedBg: "bg-red-600 text-white",
  },
};

const BURST_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export function ElasticHold({
  label = "Hold to confirm",
  confirmedLabel = "Confirmed",
  duration = 1200,
  resetDelay = 1800,
  variant = "default",
  onConfirm,
  type = "button",
  className,
  disabled,
  onPointerDown,
  onPointerUp,
  onPointerLeave,
  onPointerCancel,
  onKeyDown,
  onKeyUp,
  ...props
}: ElasticHoldProps) {
  const [status, setStatus] = useState<"idle" | "holding" | "confirmed">("idle");
  const statusRef = useRef<"idle" | "holding" | "confirmed">("idle");

  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const activeLayerRef = useRef<HTMLSpanElement>(null);
  const ringCircleRef = useRef<SVGCircleElement>(null);
  const activeRingCircleRef = useRef<SVGCircleElement>(null);
  const checkPathRef = useRef<SVGPathElement>(null);
  const idleRowRef = useRef<HTMLSpanElement>(null);
  const confirmedRowRef = useRef<HTMLSpanElement>(null);
  const sparkRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const resetTimerRef = useRef<gsap.core.Tween | null>(null);
  const holdTweenRef = useRef<gsap.core.Tween | null>(null);
  const keyHeldRef = useRef(false);
  const progressProxy = useRef({ p: 0 });

  const ringRadius = 8.5;
  const ringCircumference = 2 * Math.PI * ringRadius;

  const isReduced = () =>
    typeof window !== "undefined" && window.matchMedia(REDUCE).matches;

  const setPhase = (next: "idle" | "holding" | "confirmed") => {
    statusRef.current = next;
    setStatus(next);
  };

  const paintProgress = (p: number, fromRight = false) => {
    const clamped = Math.min(1, Math.max(0, p));
    const offset = ringCircumference * (1 - clamped);
    if (fillRef.current) {
      gsap.set(fillRef.current, {
        scaleX: clamped,
        transformOrigin: fromRight ? "100% 50%" : "0% 50%",
      });
    }
    if (activeLayerRef.current) {
      const rightInset = fromRight ? 0 : (1 - clamped) * 100;
      const leftInset = fromRight ? (1 - clamped) * 100 : 0;
      activeLayerRef.current.style.clipPath = `inset(0 ${rightInset}% 0 ${leftInset}%)`;
    }
    ringCircleRef.current?.setAttribute("stroke-dashoffset", String(offset));
    activeRingCircleRef.current?.setAttribute("stroke-dashoffset", String(offset));
  };

  const { contextSafe } = useGSAP(
    () => {
      progressProxy.current.p = 0;
      paintProgress(0);
      gsap.set(ringCircleRef.current, { strokeDasharray: ringCircumference });
      gsap.set(activeRingCircleRef.current, { strokeDasharray: ringCircumference });
      gsap.set(checkPathRef.current, {
        strokeDasharray: 24,
        strokeDashoffset: 24,
      });
      gsap.set(confirmedRowRef.current, { yPercent: 115, opacity: 0 });
      sparkRefs.current.forEach((spark) => {
        if (spark) gsap.set(spark, { scale: 0, x: 0, y: 0, opacity: 0 });
      });
    },
    { scope: wrapperRef }
  );

  const resetToIdle = contextSafe(() => {
    resetTimerRef.current?.kill();
    resetTimerRef.current = null;
    gsap.killTweensOf(progressProxy.current);
    setPhase("idle");

    if (isReduced()) {
      progressProxy.current.p = 0;
      paintProgress(0);
      gsap.set(checkPathRef.current, { strokeDashoffset: 24 });
      gsap.set(idleRowRef.current, { yPercent: 0, opacity: 1 });
      gsap.set(activeLayerRef.current, { yPercent: 0, opacity: 1 });
      gsap.set(confirmedRowRef.current, { yPercent: 115, opacity: 0 });
      gsap.set(buttonRef.current, { scale: 1 });
      return;
    }

    const tl = gsap.timeline();
    tl.to(confirmedRowRef.current, {
      yPercent: -115,
      opacity: 0,
      duration: 0.36,
      ease: "power3.in",
    })
      .fromTo(
        idleRowRef.current,
        { yPercent: 115, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.45, ease: "expo.out" },
        "-=0.14"
      )
      .set(activeLayerRef.current, { yPercent: 0, opacity: 1 }, 0)
      .to(
        progressProxy.current,
        {
          p: 0,
          duration: 0.55,
          ease: "expo.out",
          onUpdate: () => paintProgress(progressProxy.current.p, true),
          onComplete: () => paintProgress(0, false),
        },
        0
      )
      .set(checkPathRef.current, { strokeDashoffset: 24 }, 0);
  });

  const triggerConfirm = contextSafe(() => {
    setPhase("confirmed");
    onConfirm?.();

    if (isReduced()) {
      progressProxy.current.p = 1;
      paintProgress(1);
      gsap.set(idleRowRef.current, { yPercent: -115, opacity: 0 });
      gsap.set(activeLayerRef.current, { yPercent: -115, opacity: 0 });
      gsap.set(confirmedRowRef.current, { yPercent: 0, opacity: 1 });
      gsap.set(checkPathRef.current, { strokeDashoffset: 0 });
      gsap.set(buttonRef.current, { scale: 1 });
      resetTimerRef.current = gsap.delayedCall(resetDelay / 1000, resetToIdle);
      return;
    }

    gsap.to(buttonRef.current, {
      scale: 1.045,
      duration: 0.16,
      ease: "power2.out",
      onComplete: () => {
        gsap.to(buttonRef.current, {
          scale: 1,
          duration: 0.65,
          ease: "elastic.out(1, 0.38)",
        });
      },
    });

    gsap.to([idleRowRef.current, activeLayerRef.current], {
      yPercent: -115,
      opacity: 0,
      duration: 0.32,
      ease: "power3.in",
    });

    gsap.fromTo(
      confirmedRowRef.current,
      { yPercent: 115, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.5, delay: 0.08, ease: "expo.out" }
    );

    gsap.fromTo(
      checkPathRef.current,
      { strokeDashoffset: 24 },
      {
        strokeDashoffset: 0,
        duration: 0.45,
        delay: 0.14,
        ease: "power3.out",
      }
    );

    // Radial spark burst from button perimeter
    sparkRefs.current.forEach((spark, idx) => {
      if (!spark) return;
      const angle = (BURST_ANGLES[idx] * Math.PI) / 180;
      const dist = idx % 2 === 0 ? 54 : 42;
      gsap.killTweensOf(spark);
      gsap.fromTo(
        spark,
        { x: 0, y: 0, scale: 0, opacity: 1 },
        {
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * (dist * 0.55),
          scale: 1,
          opacity: 0,
          duration: 0.68,
          ease: "expo.out",
        }
      );
    });

    resetTimerRef.current = gsap.delayedCall(resetDelay / 1000, resetToIdle);
  });

  const startHold = contextSafe(() => {
    if (disabled || statusRef.current === "confirmed" || statusRef.current === "holding") {
      return;
    }
    resetTimerRef.current?.kill();
    holdTweenRef.current?.kill();
    gsap.killTweensOf(progressProxy.current);
    setPhase("holding");

    if (isReduced()) {
      triggerConfirm();
      return;
    }

    const seconds = Math.max(0.25, duration / 1000);
    gsap.set(activeLayerRef.current, { yPercent: 0, opacity: 1 });

    gsap.to(buttonRef.current, {
      scale: 0.965,
      duration: 0.18,
      ease: "power2.out",
    });

    holdTweenRef.current = gsap.to(progressProxy.current, {
      p: 1,
      duration: seconds,
      ease: "power1.inOut",
      onUpdate: () => paintProgress(progressProxy.current.p, false),
      onComplete: () => {
        holdTweenRef.current = null;
        triggerConfirm();
      },
    });
  });

  const cancelHold = contextSafe(() => {
    if (statusRef.current !== "holding") return;
    holdTweenRef.current?.kill();
    holdTweenRef.current = null;
    gsap.killTweensOf(progressProxy.current);
    setPhase("idle");

    if (isReduced()) {
      progressProxy.current.p = 0;
      paintProgress(0);
      gsap.set(buttonRef.current, { scale: 1 });
      return;
    }

    gsap.to(progressProxy.current, {
      p: 0,
      duration: 0.55,
      ease: "elastic.out(1, 0.55)",
      onUpdate: () => paintProgress(progressProxy.current.p, false),
    });
    gsap.to(buttonRef.current, {
      scale: 1,
      duration: 0.55,
      ease: "elastic.out(1, 0.42)",
      overwrite: true,
    });
  });

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerDown?.(e);
    if (e.button !== 0 && e.pointerType === "mouse") return;
    startHold();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerUp?.(e);
    cancelHold();
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerLeave?.(e);
    cancelHold();
  };

  const handlePointerCancel = (e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerCancel?.(e);
    cancelHold();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    onKeyDown?.(e);
    if ((e.key === " " || e.key === "Enter") && !e.repeat && !keyHeldRef.current) {
      e.preventDefault();
      keyHeldRef.current = true;
      startHold();
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    onKeyUp?.(e);
    if (e.key === " " || e.key === "Enter") {
      keyHeldRef.current = false;
      cancelHold();
    }
  };

  const v = VARIANT_STYLES[variant];

  return (
    <div ref={wrapperRef} className="relative inline-flex items-center justify-center">
      {/* Radial burst particles rendered outside button bounds */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        {BURST_ANGLES.map((angle, idx) => (
          <span
            key={angle}
            ref={(el) => {
              sparkRefs.current[idx] = el;
            }}
            className={cx(
              "absolute h-1.5 w-1.5 rounded-full opacity-0",
              idx % 2 === 0 ? "h-2 w-2" : "h-1.5 w-1.5",
              v.spark
            )}
          />
        ))}
      </div>

      <button
        ref={buttonRef}
        type={type}
        disabled={disabled}
        aria-live="polite"
        data-state={status}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        onPointerCancel={handlePointerCancel}
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
        onContextMenu={(e) => {
          if (statusRef.current === "holding") e.preventDefault();
        }}
        className={cx(
          "relative isolate inline-flex h-12 min-w-[12.5rem] cursor-pointer touch-none select-none items-center justify-center overflow-hidden rounded-full px-6 text-sm font-semibold tracking-tight whitespace-nowrap outline-none will-change-transform",
          "transition-shadow duration-300 hover:shadow-[0_18px_36px_-16px_rgba(43,59,214,0.35)]",
          "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2b3bd6]",
          "disabled:pointer-events-none disabled:opacity-50",
          v.shell,
          className
        )}
        {...props}
      >
        {/* Elastic horizontal fill sweep */}
        <span
          ref={fillRef}
          aria-hidden="true"
          className={cx(
            "pointer-events-none absolute inset-0 z-0 will-change-transform",
            v.fill
          )}
        />

        {/* Idle / Holding base row */}
        <span
          ref={idleRowRef}
          className="pointer-events-none relative z-10 inline-flex items-center gap-2.5 will-change-transform"
        >
          <span className="relative flex h-5 w-5 items-center justify-center">
            <svg viewBox="0 0 22 22" className="h-5 w-5 -rotate-90" aria-hidden="true">
              <circle
                cx="11"
                cy="11"
                r={ringRadius}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="opacity-20"
              />
              <circle
                ref={ringCircleRef}
                cx="11"
                cy="11"
                r={ringRadius}
                fill="none"
                strokeWidth="2"
                strokeLinecap="round"
                className={v.ring}
              />
            </svg>
            <span
              aria-hidden="true"
              className="absolute h-1.5 w-1.5 rounded-full bg-current opacity-70"
            />
          </span>
          <span>{label}</span>
        </span>

        {/* Inverted row clipped precisely to the advancing fill bar */}
        <span
          ref={activeLayerRef}
          aria-hidden="true"
          style={{ clipPath: "inset(0 100% 0 0)" }}
          className={cx(
            "pointer-events-none absolute inset-0 z-[15] inline-flex items-center justify-center gap-2.5 will-change-transform",
            v.activeText
          )}
        >
          <span className="relative flex h-5 w-5 items-center justify-center">
            <svg viewBox="0 0 22 22" className="h-5 w-5 -rotate-90" aria-hidden="true">
              <circle
                cx="11"
                cy="11"
                r={ringRadius}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="opacity-25"
              />
              <circle
                ref={activeRingCircleRef}
                cx="11"
                cy="11"
                r={ringRadius}
                fill="none"
                strokeWidth="2"
                strokeLinecap="round"
                className={v.activeRing}
              />
            </svg>
            <span
              aria-hidden="true"
              className="absolute h-1.5 w-1.5 rounded-full bg-current opacity-85"
            />
          </span>
          <span>{label}</span>
        </span>

        {/* Confirmed row with animated checkmark draw */}
        <span
          ref={confirmedRowRef}
          className={cx(
            "pointer-events-none absolute inset-0 z-20 inline-flex items-center justify-center gap-2 will-change-transform",
            v.confirmedBg
          )}
        >
          <svg
            viewBox="0 0 20 20"
            className="h-4.5 w-4.5"
            fill="none"
            aria-hidden="true"
          >
            <path
              ref={checkPathRef}
              d="M4.5 10.5L8.2 14.2L15.5 6.3"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{confirmedLabel}</span>
        </span>
      </button>
    </div>
  );
}

export default ElasticHold;
