"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!#$%&*";

interface ScrambleTextProps {
  text: string;
  className?: string;
  /** Play the scramble automatically once on mount. */
  playOnMount?: boolean;
}

export function ScrambleText({
  text,
  className = "",
  playOnMount = true,
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number | null>(null);

  const runScramble = useCallback(() => {
    if (typeof window !== "undefined") {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setDisplay(text);
        return;
      }
    }

    if (timerRef.current) window.clearInterval(timerRef.current);

    let frame = 0;
    const totalFrames = text.length * 2.2;

    timerRef.current = window.setInterval(() => {
      frame += 1;
      const revealed = Math.floor(frame / 2.2);

      const next = text
        .split("")
        .map((char, idx) => {
          if (char === " ") return " ";
          if (idx < revealed) return char;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");

      setDisplay(next);

      if (frame >= totalFrames) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, 28);
  }, [text]);

  useEffect(() => {
    if (playOnMount) runScramble();
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [playOnMount, runScramble]);

  return (
    <button
      type="button"
      onPointerEnter={runScramble}
      onFocus={runScramble}
      aria-label={text}
      className={`cursor-pointer select-none font-mono text-2xl font-bold tracking-tight text-zinc-950 transition-colors hover:text-[#2b3bd6] dark:text-zinc-50 dark:hover:text-[#8b98ff] sm:text-3xl ${className}`}
    >
      <span aria-hidden>{display}</span>
    </button>
  );
}
