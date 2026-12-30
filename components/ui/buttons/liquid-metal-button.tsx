"use client";

import React, { forwardRef, memo } from "react";
import { LiquidMetal as LiquidMetalShader } from "@paper-design/shaders-react";

const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

export interface LiquidMetalProps {
  /** Base background color of the liquid metal. */
  colorBack?: string;
  /** Tint/highlight color for the chrome effect. */
  colorTint?: string;
  /** Animation speed (0.1 - 2.0 recommended). */
  speed?: number;
  /** Pattern complexity/repetition (1 - 10). */
  repetition?: number;
  /** Wave distortion amount (0 - 1). */
  distortion?: number;
  /** Texture scale. */
  scale?: number;
  /** Additional CSS classes. */
  className?: string;
  /** Inline styles. */
  style?: React.CSSProperties;
}

export const LiquidMetal = memo(function LiquidMetal({
  colorBack = "#aaaaac",
  colorTint = "#ffffff",
  speed = 0.5,
  repetition = 4,
  distortion = 0.1,
  scale = 1,
  className,
  style,
}: LiquidMetalProps) {
  return (
    <div
      className={cx("absolute inset-0 z-0 overflow-hidden", className)}
      style={style}
    >
      <LiquidMetalShader
        colorBack={colorBack}
        colorTint={colorTint}
        speed={speed}
        repetition={repetition}
        distortion={distortion}
        softness={0}
        shiftRed={0.3}
        shiftBlue={-0.3}
        angle={45}
        shape="none"
        scale={scale}
        fit="cover"
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
});

LiquidMetal.displayName = "LiquidMetal";

export interface LiquidMetalButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button content. */
  children: React.ReactNode;
  /** Optional icon displayed on the left. */
  icon?: React.ReactNode;
  /** Border width in pixels. @default 4 */
  borderWidth?: number;
  /** Configuration for the LiquidMetal shader. */
  metalConfig?: Omit<LiquidMetalProps, "className" | "style">;
  /** Size variant. @default "md" */
  size?: "sm" | "md" | "lg";
}

export const LiquidMetalButton = forwardRef<
  HTMLButtonElement,
  LiquidMetalButtonProps
>(
  (
    {
      children,
      icon,
      borderWidth = 4,
      metalConfig,
      size = "md",
      type = "button",
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const sizeStyles = {
      sm: icon ? "py-2 pl-2 pr-6 gap-3 text-sm" : "py-2 px-5 text-sm",
      md: icon ? "py-2.5 pl-2.5 pr-7 gap-3.5 text-sm" : "py-3 px-7 text-sm",
      lg: icon ? "py-3.5 pl-3.5 pr-9 gap-5 text-base" : "py-4 px-9 text-base",
    };

    const iconSizes = {
      sm: "w-7 h-7",
      md: "w-9 h-9",
      lg: "w-11 h-11",
    };

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        className={cx(
          "relative group cursor-pointer border-none bg-transparent p-0 outline-none transition-transform duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2b3bd6] disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none rounded-full",
          className
        )}
        {...props}
      >
        <div
          className="relative overflow-hidden rounded-full shadow-[0_18px_42px_-14px_rgba(0,0,0,0.3)]"
          style={{ padding: borderWidth }}
        >
          <LiquidMetal
            colorBack={metalConfig?.colorBack ?? "#888888"}
            colorTint={metalConfig?.colorTint ?? "#ffffff"}
            speed={metalConfig?.speed ?? 0.4}
            repetition={metalConfig?.repetition ?? 4}
            distortion={metalConfig?.distortion ?? 0.15}
            scale={metalConfig?.scale ?? 1}
            className="absolute inset-0 z-0 rounded-full"
          />

          <div
            className={cx(
              "relative z-10 flex items-center rounded-full",
              "bg-white dark:bg-black",
              "transition-colors duration-200",
              "group-hover:bg-neutral-50 dark:group-hover:bg-neutral-900",
              sizeStyles[size]
            )}
          >
            {icon && (
              <div
                className={cx(
                  "flex items-center justify-center rounded-full",
                  "bg-neutral-100 dark:bg-neutral-900",
                  "border border-neutral-200 dark:border-neutral-800",
                  iconSizes[size]
                )}
              >
                <span className="text-neutral-800 dark:text-neutral-200">
                  {icon}
                </span>
              </div>
            )}
            <span className="font-semibold tracking-tight text-black dark:text-white">
              {children}
            </span>
          </div>
        </div>
      </button>
    );
  }
);

LiquidMetalButton.displayName = "LiquidMetalButton";

export default LiquidMetalButton;
