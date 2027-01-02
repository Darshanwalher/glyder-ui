"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";

export interface PeekPart {
  text: string;
  /** Image URL. Makes this part hoverable. */
  image?: string;
  /** CSS background used when there is no image. */
  art?: string;
}

const DEFAULT_PARTS: PeekPart[] = [
  { text: "We design" },
  {
    text: "brands",
    image: "/images/peek/brands.jpg",
    art: "linear-gradient(135deg,#2b3bd6,#aab4ff)",
  },
  { text: ", build" },
  {
    text: "websites",
    image: "/images/peek/websites.jpg",
    art: "linear-gradient(135deg,#ff8a5b,#7a1f4b)",
  },
  { text: "and craft" },
  {
    text: "motion",
    image: "/images/peek/motion.jpg",
    art: "linear-gradient(135deg,#3ecf8e,#0b3b34)",
  },
  { text: "that people remember." },
];

export function ImagePeek({ parts = DEFAULT_PARTS }: { parts?: PeekPart[] }) {
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 26, mass: 0.6 });
  // The picture leans into the direction of travel.
  const rotate = useTransform(
    useVelocity(sx),
    [-1200, 0, 1200],
    [-12, 0, 12],
    { clamp: true }
  );
  const current = active === null ? null : parts[active];

  const place = (
    clientX: number,
    clientY: number,
    el: HTMLElement,
    jump = false
  ) => {
    const box = el.closest("[data-peek-root]")!.getBoundingClientRect();
    const nextX = clientX - box.left;
    const nextY = clientY - box.top;
    x.set(nextX);
    y.set(nextY);
    if (jump || reduce) {
      sx.jump(nextX);
      sy.jump(nextY);
    }
  };

  const showAtWord = (el: HTMLElement, i: number) => {
    const box = el.getBoundingClientRect();
    place(box.left + box.width / 2, box.top, el, true);
    setActive(i);
  };

  return (
    <div data-peek-root className="relative w-full max-w-3xl py-24">
      <p className="text-balance text-center text-3xl font-semibold leading-snug tracking-[-0.035em] text-zinc-400 dark:text-zinc-500 sm:text-5xl">
        {parts.map((part, i) => {
          const space = parts[i + 1]?.text.startsWith(",") ? "" : " ";
          if (!part.image && !part.art)
            return (
              <span key={i}>
                {part.text}
                {space}
              </span>
            );
          return (
            <span key={i}>
              <button
                type="button"
                onPointerEnter={(e) => {
                  if (e.pointerType !== "mouse") return;
                  place(e.clientX, e.clientY, e.currentTarget, active === null);
                  setActive(i);
                }}
                onPointerMove={(e) => {
                  if (e.pointerType === "mouse")
                    place(e.clientX, e.clientY, e.currentTarget);
                }}
                onPointerLeave={(e) =>
                  e.pointerType === "mouse" && setActive(null)
                }
                onFocus={(e) => showAtWord(e.currentTarget, i)}
                onBlur={() => setActive(null)}
                onClick={(e) => showAtWord(e.currentTarget, i)}
                className="cursor-pointer text-zinc-950 underline decoration-[#2b3bd6]/30 decoration-2 underline-offset-8 transition-colors duration-300 hover:text-[#2b3bd6] hover:decoration-[#2b3bd6] dark:text-white dark:hover:text-[#8b98ff]"
              >
                {part.text}
              </button>
              {space}
            </span>
          );
        })}
      </p>

      <motion.div
        aria-hidden
        style={{ x: sx, y: sy }}
        className="pointer-events-none absolute left-0 top-0 z-10"
      >
        <AnimatePresence>
          {current && (
            <motion.div
              key={active}
              initial={
                reduce
                  ? false
                  : {
                      opacity: 0,
                      scale: 0.6,
                      clipPath: "inset(45% 20% 45% 20% round 16px)",
                    }
              }
              animate={{
                opacity: 1,
                scale: 1,
                clipPath: "inset(0% 0% 0% 0% round 16px)",
              }}
              exit={{ opacity: 0, scale: reduce ? 1 : 0.85 }}
              transition={{
                duration: reduce ? 0 : 0.45,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ rotate: reduce ? 0 : rotate, background: current.art }}
              className="absolute -left-28 -top-44 h-36 w-56 overflow-hidden rounded-2xl shadow-2xl"
            >
              {current.image && (
                <img
                  src={current.image}
                  alt=""
                  className="h-full w-full object-cover"
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export default ImagePeek;
