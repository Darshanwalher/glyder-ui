"use client";

import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

export interface CreepyButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  /** Optional custom class for the button container. */
  className?: string;
  /** Optional custom class for the sliding button cover. */
  coverClassName?: string;
}

type Coords = {
  x: number;
  y: number;
};

export const CreepyButton = ({
  children,
  type = "button",
  className,
  coverClassName,
  onClick,
  ...props
}: CreepyButtonProps) => {
  const reduce = useReducedMotion();
  const eyesRef = useRef<HTMLSpanElement>(null);
  const [eyeCoords, setEyeCoords] = useState<Coords>({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const updateEyes = (e: React.MouseEvent | React.TouchEvent) => {
    if (reduce || !eyesRef.current) return;
    const userEvent =
      "touches" in e ? e.touches[0] : (e as React.MouseEvent);
    if (!userEvent) return;

    const eyesRect = eyesRef.current.getBoundingClientRect();
    const eyesCenter = {
      x: eyesRect.left + eyesRect.width / 2,
      y: eyesRect.top + eyesRect.height / 2,
    };

    const dx = userEvent.clientX - eyesCenter.x;
    const dy = userEvent.clientY - eyesCenter.y;
    const angle = Math.atan2(-dy, dx) + Math.PI / 2;

    const visionRangeX = 180;
    const visionRangeY = 75;
    const distance = Math.hypot(dx, dy);

    const x = (Math.sin(angle) * Math.min(distance, visionRangeX)) / visionRangeX;
    const y = (Math.cos(angle) * Math.min(distance, visionRangeY)) / visionRangeY;

    setEyeCoords({ x, y });
  };

  const resetEyes = () => {
    setEyeCoords({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const pupilStyle = {
    transform: `translate(calc(-50% + ${eyeCoords.x * 50}%), calc(-50% + ${eyeCoords.y * 50}%))`,
  };

  return (
    <button
      type={type}
      className={cx(
        "relative min-w-[9em] rounded-xl bg-black cursor-pointer outline-none select-none group [-webkit-tap-highlight-color:transparent]",
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2b3bd6]",
        className
      )}
      onClick={onClick}
      onMouseMove={(e) => {
        updateEyes(e);
        setIsHovered(true);
      }}
      onTouchMove={updateEyes}
      onMouseLeave={resetEyes}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      {...props}
    >
      {/* Eyes Container */}
      <span
        ref={eyesRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[0.5em] right-[1em] z-0 flex h-[0.75em] items-center gap-[0.375em]"
      >
        {[0, 1].map((idx) => (
          <motion.span
            key={idx}
            className="relative w-[0.75em] overflow-hidden rounded-full bg-white"
            animate={
              reduce
                ? { height: "0.75em" }
                : { height: ["0.75em", "0.75em", "0em", "0.75em"] }
            }
            transition={
              reduce
                ? undefined
                : {
                    duration: 3,
                    times: [0, 0.92, 0.96, 1],
                    repeat: Infinity,
                    ease: "linear",
                  }
            }
          >
            <span
              className="absolute left-1/2 top-1/2 h-[0.375em] w-[0.375em] rounded-full bg-black transition-transform duration-75 ease-out"
              style={pupilStyle}
            />
          </motion.span>
        ))}
      </span>

      {/* Button Cover */}
      <motion.span
        className={cx(
          "absolute inset-0 flex items-center justify-center rounded-xl bg-[#2b3bd6] px-4 py-2 font-bold tracking-wider text-white",
          "shadow-[inset_0_0_0_0.125em_rgba(0,0,0,1)]",
          "origin-[1.25em_50%]",
          coverClassName
        )}
        animate={{
          rotate: isHovered && !reduce ? -12 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 20,
          mass: 0.8,
        }}
      >
        {children}
      </motion.span>

      {/* Invisible placeholder to maintain button size */}
      <span className="block min-w-[9em] px-4 py-2 font-bold tracking-wider opacity-0">
        {children}
      </span>
    </button>
  );
};

export default CreepyButton;
