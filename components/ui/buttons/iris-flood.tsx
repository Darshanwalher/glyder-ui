"use client";

import React, { useId, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export type IrisFloodVariant = "default" | "accent" | "dark";
export type IrisFloodSize = "sm" | "default" | "lg";

export interface IrisFloodProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button label content. */
  children?: React.ReactNode;
  /** Visual color scheme. @default "default" */
  variant?: IrisFloodVariant;
  /** Controls height, padding, and typography scale. @default "default" */
  size?: IrisFloodSize;
  /** Show the kinetic arrow beside the label. @default true */
  showArrow?: boolean;
  /** Magnetic pull multiplier on mouse hover (0 disables pull). @default 0.22 */
  magnetic?: number;
}

const REDUCE = "(prefers-reduced-motion: reduce)";

const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

const VARIANT_CLASSES: Record<
  IrisFloodVariant,
  { shell: string; flood: string; restText: string; activeText: string }
> = {
  default: {
    shell:
      "border border-zinc-900/15 bg-white text-zinc-950 shadow-[0_14px_32px_-16px_rgba(11,11,20,0.28)] dark:border-white/15 dark:bg-zinc-950 dark:text-white dark:shadow-[0_18px_40px_-16px_rgba(0,0,0,0.75)]",
    flood: "bg-zinc-950 dark:bg-white",
    restText: "text-zinc-950 dark:text-white",
    activeText: "text-white dark:text-zinc-950",
  },
  accent: {
    shell:
      "border border-[#2b3bd6]/30 bg-white text-[#1f2cb3] shadow-[0_16px_36px_-16px_rgba(43,59,214,0.42)] dark:border-[#6372ff]/35 dark:bg-[#0d1026] dark:text-[#b6beff]",
    flood: "bg-[#2b3bd6]",
    restText: "text-[#1f2cb3] dark:text-[#b6beff]",
    activeText: "text-white",
  },
  dark: {
    shell:
      "border border-white/15 bg-zinc-950 text-white shadow-[0_18px_38px_-16px_rgba(0,0,0,0.65)]",
    flood: "bg-gradient-to-br from-[#2b3bd6] via-[#4f5ef0] to-[#7c88ff]",
    restText: "text-white",
    activeText: "text-white",
  },
};

const SIZE_CLASSES: Record<
  IrisFloodSize,
  { button: string; icon: string; height: string }
> = {
  sm: {
    button: "px-5 py-2.5 text-xs gap-2",
    icon: "h-3.5 w-3.5",
    height: "h-4 leading-4",
  },
  default: {
    button: "px-7 py-3.5 text-sm gap-2.5",
    icon: "h-4 w-4",
    height: "h-5 leading-5",
  },
  lg: {
    button: "px-9 py-4 text-base gap-3",
    icon: "h-4.5 w-4.5",
    height: "h-6 leading-6",
  },
};

const ArrowIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export function IrisFlood({
  children = "Explore work",
  variant = "default",
  size = "default",
  showArrow = true,
  magnetic = 0.22,
  type = "button",
  className,
  disabled,
  onPointerEnter,
  onPointerMove,
  onPointerLeave,
  onPointerDown,
  onPointerUp,
  onPointerCancel,
  onFocus,
  onBlur,
  ...props
}: IrisFloodProps) {
  const rawId = useId();
  const clipId = `iris-flood-${rawId.replace(/[^a-zA-Z0-9-_]/g, "")}`;

  const buttonRef = useRef<HTMLButtonElement>(null);
  const floodRef = useRef<HTMLSpanElement>(null);
  const clipCircleRef = useRef<SVGCircleElement>(null);
  const sheenRef = useRef<HTMLSpanElement>(null);
  const restTrackRef = useRef<HTMLSpanElement>(null);
  const activeTrackRef = useRef<HTMLSpanElement>(null);
  const arrowRestRef = useRef<HTMLSpanElement>(null);
  const arrowActiveRef = useRef<HTMLSpanElement>(null);

  const quickX = useRef<gsap.QuickToFunc | null>(null);
  const quickY = useRef<gsap.QuickToFunc | null>(null);
  const sheenX = useRef<gsap.QuickToFunc | null>(null);
  const sheenY = useRef<gsap.QuickToFunc | null>(null);
  const radiusProxy = useRef({ r: 0, x: 0, y: 0 });
  const isActiveRef = useRef(false);

  const isReduced = () =>
    typeof window !== "undefined" && window.matchMedia(REDUCE).matches;

  const paintClip = () => {
    const circle = clipCircleRef.current;
    if (!circle) return;
    circle.setAttribute("cx", radiusProxy.current.x.toFixed(1));
    circle.setAttribute("cy", radiusProxy.current.y.toFixed(1));
    circle.setAttribute("r", Math.max(0, radiusProxy.current.r).toFixed(1));
  };

  const { contextSafe } = useGSAP(
    () => {
      const btn = buttonRef.current;
      if (!btn) return;

      quickX.current = gsap.quickTo(btn, "x", {
        duration: 0.45,
        ease: "power3.out",
      });
      quickY.current = gsap.quickTo(btn, "y", {
        duration: 0.45,
        ease: "power3.out",
      });

      if (sheenRef.current) {
        sheenX.current = gsap.quickTo(sheenRef.current, "x", {
          duration: 0.35,
          ease: "power3.out",
        });
        sheenY.current = gsap.quickTo(sheenRef.current, "y", {
          duration: 0.35,
          ease: "power3.out",
        });
      }

      gsap.set(floodRef.current, { scale: 0, opacity: 1 });
      gsap.set(activeTrackRef.current, { yPercent: 100 });
      gsap.set(arrowActiveRef.current, { xPercent: -120, opacity: 0 });
      paintClip();
    },
    { scope: buttonRef }
  );

  const getLocalPoint = (clientX: number, clientY: number) => {
    const btn = buttonRef.current;
    if (!btn) return { x: 0, y: 0, width: 0, height: 0, maxR: 0 };
    const rect = btn.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const maxR = Math.max(
      Math.hypot(x, y),
      Math.hypot(rect.width - x, y),
      Math.hypot(x, rect.height - y),
      Math.hypot(rect.width - x, rect.height - y)
    );
    return { x, y, width: rect.width, height: rect.height, maxR: maxR + 6 };
  };

  const animateIn = contextSafe((x: number, y: number, maxR: number) => {
    isActiveRef.current = true;
    const flood = floodRef.current;
    if (!flood) return;

    const diameter = maxR * 2;
    gsap.set(flood, {
      width: diameter,
      height: diameter,
      left: x - maxR,
      top: y - maxR,
    });

    radiusProxy.current.x = x;
    radiusProxy.current.y = y;

    gsap.killTweensOf([
      flood,
      radiusProxy.current,
      restTrackRef.current,
      activeTrackRef.current,
      arrowRestRef.current,
      arrowActiveRef.current,
      sheenRef.current,
    ]);

    if (isReduced()) {
      radiusProxy.current.r = maxR;
      paintClip();
      gsap.set(flood, { scale: 1 });
      gsap.set(restTrackRef.current, { yPercent: -100 });
      gsap.set(activeTrackRef.current, { yPercent: 0 });
      gsap.set(arrowRestRef.current, { xPercent: 120, opacity: 0 });
      gsap.set(arrowActiveRef.current, { xPercent: 0, opacity: 1 });
      return;
    }

    gsap.fromTo(
      flood,
      { scale: 0 },
      { scale: 1, duration: 0.62, ease: "expo.out" }
    );
    gsap.to(radiusProxy.current, {
      r: maxR,
      duration: 0.62,
      ease: "expo.out",
      onUpdate: paintClip,
    });
    gsap.to(sheenRef.current, { opacity: 1, duration: 0.35, ease: "power2.out" });
    gsap.to(restTrackRef.current, {
      yPercent: -105,
      duration: 0.5,
      ease: "expo.out",
    });
    gsap.to(activeTrackRef.current, {
      yPercent: 0,
      duration: 0.52,
      ease: "expo.out",
    });
    if (arrowRestRef.current && arrowActiveRef.current) {
      gsap.to(arrowRestRef.current, {
        xPercent: 115,
        opacity: 0,
        duration: 0.42,
        ease: "expo.out",
      });
      gsap.fromTo(
        arrowActiveRef.current,
        { xPercent: -115, opacity: 0 },
        {
          xPercent: 0,
          opacity: 1,
          duration: 0.5,
          delay: 0.04,
          ease: "expo.out",
        }
      );
    }
  });

  const animateOut = contextSafe((x: number, y: number, maxR: number) => {
    isActiveRef.current = false;
    const flood = floodRef.current;
    if (!flood) return;

    const diameter = maxR * 2;
    gsap.set(flood, {
      width: diameter,
      height: diameter,
      left: x - maxR,
      top: y - maxR,
    });

    radiusProxy.current.x = x;
    radiusProxy.current.y = y;

    gsap.killTweensOf([
      flood,
      radiusProxy.current,
      restTrackRef.current,
      activeTrackRef.current,
      arrowRestRef.current,
      arrowActiveRef.current,
      sheenRef.current,
    ]);

    if (isReduced()) {
      radiusProxy.current.r = 0;
      paintClip();
      gsap.set(flood, { scale: 0 });
      gsap.set(restTrackRef.current, { yPercent: 0 });
      gsap.set(activeTrackRef.current, { yPercent: 100 });
      gsap.set(arrowRestRef.current, { xPercent: 0, opacity: 1 });
      gsap.set(arrowActiveRef.current, { xPercent: -115, opacity: 0 });
      return;
    }

    gsap.to(flood, { scale: 0, duration: 0.52, ease: "power3.inOut" });
    gsap.to(radiusProxy.current, {
      r: 0,
      duration: 0.52,
      ease: "power3.inOut",
      onUpdate: paintClip,
    });
    gsap.to(sheenRef.current, { opacity: 0, duration: 0.3, ease: "power2.out" });
    gsap.to(restTrackRef.current, {
      yPercent: 0,
      duration: 0.46,
      ease: "expo.out",
    });
    gsap.to(activeTrackRef.current, {
      yPercent: 105,
      duration: 0.44,
      ease: "expo.out",
    });
    if (arrowRestRef.current && arrowActiveRef.current) {
      gsap.to(arrowActiveRef.current, {
        xPercent: -115,
        opacity: 0,
        duration: 0.38,
        ease: "expo.out",
      });
      gsap.to(arrowRestRef.current, {
        xPercent: 0,
        opacity: 1,
        duration: 0.48,
        ease: "expo.out",
      });
    }
  });

  const handleEnter = (e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerEnter?.(e);
    if (disabled || e.pointerType === "touch") return;
    const { x, y, maxR } = getLocalPoint(e.clientX, e.clientY);
    animateIn(x, y, maxR);
  };

  const handleMove = contextSafe((e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerMove?.(e);
    if (disabled || e.pointerType === "touch" || isReduced()) return;
    const { x, y, width, height } = getLocalPoint(e.clientX, e.clientY);

    if (magnetic > 0 && quickX.current && quickY.current) {
      quickX.current((x - width / 2) * magnetic);
      quickY.current((y - height / 2) * magnetic);
    }

    if (sheenX.current && sheenY.current) {
      sheenX.current(x - width / 2);
      sheenY.current(y - height / 2);
    }
  });

  const handleLeave = contextSafe((e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerLeave?.(e);
    if (e.pointerType !== "touch") {
      const { x, y, maxR } = getLocalPoint(e.clientX, e.clientY);
      animateOut(x, y, maxR);
    }
    if (buttonRef.current) {
      gsap.to(buttonRef.current, {
        x: 0,
        y: 0,
        scale: 1,
        duration: isReduced() ? 0 : 0.85,
        ease: "elastic.out(1, 0.42)",
        overwrite: "auto",
      });
    }
  });

  const handleDown = contextSafe((e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerDown?.(e);
    if (disabled || !buttonRef.current) return;
    gsap.to(buttonRef.current, {
      scale: isReduced() ? 1 : 0.955,
      duration: 0.14,
      ease: "power2.out",
      overwrite: "auto",
    });
  });

  const handleUp = contextSafe((e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerUp?.(e);
    if (!buttonRef.current) return;
    gsap.to(buttonRef.current, {
      scale: 1,
      duration: isReduced() ? 0 : 0.5,
      ease: "elastic.out(1, 0.45)",
      overwrite: "auto",
    });
  });

  const handleCancel = contextSafe((e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerCancel?.(e);
    if (!buttonRef.current) return;
    gsap.to(buttonRef.current, {
      x: 0,
      y: 0,
      scale: 1,
      duration: isReduced() ? 0 : 0.5,
      ease: "power3.out",
      overwrite: "auto",
    });
    const rect = buttonRef.current.getBoundingClientRect();
    const maxR = Math.hypot(rect.width, rect.height) / 2 + 6;
    animateOut(rect.width / 2, rect.height / 2, maxR);
  });

  const handleFocus = (e: React.FocusEvent<HTMLButtonElement>) => {
    onFocus?.(e);
    const btn = buttonRef.current;
    if (disabled || !btn || !btn.matches(":focus-visible")) return;
    const rect = btn.getBoundingClientRect();
    const maxR = Math.hypot(rect.width, rect.height) / 2 + 6;
    animateIn(rect.width / 2, rect.height / 2, maxR);
  };

  const handleBlur = (e: React.FocusEvent<HTMLButtonElement>) => {
    onBlur?.(e);
    const btn = buttonRef.current;
    if (!btn || !isActiveRef.current) return;
    const rect = btn.getBoundingClientRect();
    const maxR = Math.hypot(rect.width, rect.height) / 2 + 6;
    animateOut(rect.width / 2, rect.height / 2, maxR);
  };

  const v = VARIANT_CLASSES[variant];
  const s = SIZE_CLASSES[size];

  return (
    <button
      ref={buttonRef}
      type={type}
      disabled={disabled}
      onPointerEnter={handleEnter}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onPointerDown={handleDown}
      onPointerUp={handleUp}
      onPointerCancel={handleCancel}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className={cx(
        "relative isolate inline-flex cursor-pointer select-none items-center justify-center overflow-hidden rounded-full font-semibold tracking-tight whitespace-nowrap outline-none",
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2b3bd6]",
        "disabled:pointer-events-none disabled:opacity-50",
        v.shell,
        s.button,
        className
      )}
      {...props}
    >
      {/* Shared SVG clip path keeps inverted text perfectly locked to the iris edge */}
      <svg
        aria-hidden="true"
        focusable="false"
        className="pointer-events-none absolute inset-0 h-0 w-0 overflow-hidden"
      >
        <defs>
          <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
            <circle ref={clipCircleRef} cx={0} cy={0} r={0} />
          </clipPath>
        </defs>
      </svg>

      {/* Directional expanding iris flood */}
      <span
        ref={floodRef}
        aria-hidden="true"
        className={cx(
          "pointer-events-none absolute z-0 rounded-full will-change-transform",
          v.flood
        )}
      />

      {/* Cursor-tracking specular highlight over the flood */}
      <span
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center opacity-0"
      >
        <span className="h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.22)_0%,transparent_70%)]" />
      </span>

      {/* Resting label layer */}
      <span
        className={cx(
          "pointer-events-none relative z-10 inline-flex items-center justify-center gap-2",
          v.restText
        )}
      >
        <span className={cx("relative block overflow-hidden", s.height)}>
          <span ref={restTrackRef} className="block will-change-transform">
            {children}
          </span>
        </span>
        {showArrow && (
          <span className="relative block overflow-hidden">
            <span ref={arrowRestRef} className="block will-change-transform">
              <ArrowIcon className={s.icon} />
            </span>
          </span>
        )}
      </span>

      {/* Inverted label layer clipped precisely to the expanding iris circle */}
      <span
        aria-hidden="true"
        style={{
          clipPath: `url(#${clipId})`,
          WebkitClipPath: `url(#${clipId})`,
        }}
        className={cx(
          "pointer-events-none absolute inset-0 z-20 inline-flex items-center justify-center gap-2 px-[inherit]",
          v.activeText
        )}
      >
        <span className={cx("relative block overflow-hidden", s.height)}>
          <span ref={activeTrackRef} className="block will-change-transform">
            {children}
          </span>
        </span>
        {showArrow && (
          <span className="relative block overflow-hidden">
            <span ref={arrowActiveRef} className="block will-change-transform">
              <ArrowIcon className={s.icon} />
            </span>
          </span>
        )}
      </span>
    </button>
  );
}

export default IrisFlood;
