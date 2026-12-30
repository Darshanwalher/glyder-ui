"use client";

import React from "react";

export interface CornerButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Icon rendered to the right of the label. Defaults to the pencil SVG. */
  icon?: React.ReactNode;
  /** Show the default pencil icon. Set to false to hide it. @default true */
  showIcon?: boolean;
  /** Accent color used for the button background and corner glow. @default "#2b3bd6" */
  accentColor?: string;
  /** Extra classes applied to the outer wrapper div. */
  wrapperClassName?: string;
}

const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

const PencilIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M17.6744 11.4075L15.7691 17.1233C15.7072 17.309 15.5586 17.4529 15.3709 17.5087L3.69348 20.9803C3.22819 21.1186 2.79978 20.676 2.95328 20.2155L6.74467 8.84131C6.79981 8.67588 6.92419 8.54263 7.08543 8.47624L12.472 6.25822C12.696 6.166 12.9535 6.21749 13.1248 6.38876L17.5294 10.7935C17.6901 10.9542 17.7463 11.1919 17.6744 11.4075Z" />
    <path d="M3.2959 20.6016L9.65986 14.2376" />
    <path d="M17.7917 11.0557L20.6202 8.22724C21.4012 7.44619 21.4012 6.17986 20.6202 5.39881L18.4989 3.27749C17.7178 2.49645 16.4515 2.49645 15.6704 3.27749L12.842 6.10592" />
    <path d="M11.7814 12.1163C11.1956 11.5305 10.2458 11.5305 9.66004 12.1163C9.07426 12.7021 9.07426 13.6519 9.66004 14.2376C10.2458 14.8234 11.1956 14.8234 11.7814 14.2376C12.3671 13.6519 12.3671 12.7021 11.7814 12.1163Z" />
  </svg>
);

export function CornerButton({
  children = "Start designing",
  icon,
  showIcon = true,
  accentColor = "#2b3bd6",
  type = "button",
  className,
  wrapperClassName,
  style,
  ...props
}: CornerButtonProps) {
  const resolvedIcon =
    icon ?? (showIcon ? <PencilIcon className="corner-btn-svg" /> : null);

  return (
    <div
      className={cx("corner-btn-wrapper", wrapperClassName)}
      style={
        {
          "--corner-accent": accentColor,
          "--corner-accent-glow": `color-mix(in srgb, ${accentColor} 18%, transparent)`,
        } as React.CSSProperties
      }
    >
      {/* Animated corner lines */}
      <div className="corner-line horizontal top" aria-hidden="true" />
      <div className="corner-line vertical right" aria-hidden="true" />
      <div className="corner-line horizontal bottom" aria-hidden="true" />
      <div className="corner-line vertical left" aria-hidden="true" />

      {/* Animated corner dots */}
      <div className="corner-dot top left" aria-hidden="true" />
      <div className="corner-dot top right" aria-hidden="true" />
      <div className="corner-dot bottom right" aria-hidden="true" />
      <div className="corner-dot bottom left" aria-hidden="true" />

      <button
        type={type}
        className={cx("corner-btn", className)}
        style={style}
        {...props}
      >
        <span className="corner-btn-text">{children}</span>
        {resolvedIcon}
      </button>

      <style>{`
        .corner-btn-wrapper {
          --dot-size: 6px;
          --line-weight: 1px;
          --padding: 0.9rem 1.1rem;
          --speed: 0.28s;
          --dot-color: #737373;
          --line-color: #a3a3a3;

          position: relative;
          display: inline-flex;
          justify-content: center;
          align-items: center;
          padding: var(--padding);
          background-color: transparent;
          transition: background-color 0.25s ease-in-out;
          user-select: none;
        }

        .corner-btn-wrapper:has(.corner-btn:hover),
        .corner-btn-wrapper:has(.corner-btn:focus-visible) {
          animation: corner-bg-change calc(var(--speed) * 4) ease-in-out forwards;
        }

        @keyframes corner-bg-change {
          80% { background-color: transparent; }
          100% { background-color: var(--corner-accent-glow); }
        }

        .corner-btn {
          position: relative;
          display: inline-flex;
          justify-content: center;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.3rem;
          background-color: var(--corner-accent);
          border: none;
          color: #ffffff;
          font-size: 0.95rem;
          font-weight: 600;
          letter-spacing: -0.01em;
          border-radius: 12px;
          cursor: pointer;
          box-shadow: 0 10px 24px -12px rgba(0, 0, 0, 0.35);
          transition:
            background-color 0.2s ease-out,
            color 0.2s ease-out,
            transform 0.2s ease-out,
            box-shadow 0.2s ease-out,
            border-radius 0.25s ease-out;
        }

        .corner-btn:hover {
          background-color: #000000;
          color: #ffffff;
          transform: scale(1.03);
          border-radius: 8px;
        }

        .dark .corner-btn:hover {
          background-color: #ffffff;
          color: #000000;
        }

        .corner-btn:active {
          transform: scale(0.98);
        }

        .corner-btn:focus-visible {
          outline: 2px solid var(--corner-accent);
          outline-offset: 4px;
        }

        .corner-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          pointer-events: none;
        }

        .corner-btn-svg {
          height: 18px;
          width: 18px;
          flex-shrink: 0;
          stroke-width: 1.5;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke: currentColor;
          fill: none;
          transition: transform 0.25s ease-out;
        }

        .corner-btn:hover .corner-btn-svg {
          transform: rotate(-8deg) scale(1.06);
        }

        .corner-dot {
          position: absolute;
          width: var(--dot-size);
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: var(--dot-color);
          opacity: 0;
        }

        .corner-btn-wrapper:has(.corner-btn:hover) .corner-dot.top.left,
        .corner-btn-wrapper:has(.corner-btn:focus-visible) .corner-dot.top.left {
          top: 50%; left: 20%;
          animation: corner-dot-tl var(--speed) ease-in-out forwards;
        }
        @keyframes corner-dot-tl {
          90% { opacity: 0.6; }
          100% { top: calc(var(--dot-size) * -0.5); left: calc(var(--dot-size) * -0.5); opacity: 1; }
        }

        .corner-btn-wrapper:has(.corner-btn:hover) .corner-dot.top.right,
        .corner-btn-wrapper:has(.corner-btn:focus-visible) .corner-dot.top.right {
          top: 50%; right: 20%;
          animation: corner-dot-tr var(--speed) ease-in-out forwards;
          animation-delay: calc(var(--speed) * 0.6);
        }
        @keyframes corner-dot-tr {
          80% { opacity: 0.6; }
          100% { top: calc(var(--dot-size) * -0.5); right: calc(var(--dot-size) * -0.5); opacity: 1; }
        }

        .corner-btn-wrapper:has(.corner-btn:hover) .corner-dot.bottom.right,
        .corner-btn-wrapper:has(.corner-btn:focus-visible) .corner-dot.bottom.right {
          bottom: 50%; right: 20%;
          animation: corner-dot-br var(--speed) ease-in-out forwards;
          animation-delay: calc(var(--speed) * 1.2);
        }
        @keyframes corner-dot-br {
          80% { opacity: 0.6; }
          100% { bottom: calc(var(--dot-size) * -0.5); right: calc(var(--dot-size) * -0.5); opacity: 1; }
        }

        .corner-btn-wrapper:has(.corner-btn:hover) .corner-dot.bottom.left,
        .corner-btn-wrapper:has(.corner-btn:focus-visible) .corner-dot.bottom.left {
          bottom: 50%; left: 20%;
          animation: corner-dot-bl var(--speed) ease-in-out forwards;
          animation-delay: calc(var(--speed) * 1.8);
        }
        @keyframes corner-dot-bl {
          80% { opacity: 0.6; }
          100% { bottom: calc(var(--dot-size) * -0.5); left: calc(var(--dot-size) * -0.5); opacity: 1; }
        }

        .corner-line {
          position: absolute;
        }
        .corner-line.horizontal {
          height: var(--line-weight);
          width: 100%;
          background-image: repeating-linear-gradient(
            90deg,
            transparent 0 calc(var(--line-weight) * 2),
            var(--line-color) calc(var(--line-weight) * 2) calc(var(--line-weight) * 4)
          );
        }
        .corner-line.vertical {
          width: var(--line-weight);
          height: 100%;
          background-image: repeating-linear-gradient(
            0deg,
            transparent 0 calc(var(--line-weight) * 2),
            var(--line-color) calc(var(--line-weight) * 2) calc(var(--line-weight) * 4)
          );
        }

        .corner-line.top    { top:    calc(var(--line-weight) * -0.5); transform-origin: top left;    transform: rotate(5deg) scaleX(0); }
        .corner-line.bottom { bottom: calc(var(--line-weight) * -0.5); transform-origin: bottom right; transform: rotate(5deg) scaleX(0); }
        .corner-line.left   { left:   calc(var(--line-weight) * -0.5); transform-origin: bottom left;  transform: scaleY(0); }
        .corner-line.right  { right:  calc(var(--line-weight) * -0.5); transform-origin: top right;    transform: rotate(5deg) scaleY(0); }

        .corner-btn-wrapper:has(.corner-btn:hover) .corner-line.top,
        .corner-btn-wrapper:has(.corner-btn:focus-visible) .corner-line.top {
          animation: corner-line-top var(--speed) ease-in-out forwards;
          animation-delay: calc(var(--speed) * 0.8);
        }
        @keyframes corner-line-top { 100% { transform: rotate(0deg) scaleX(1); } }

        .corner-btn-wrapper:has(.corner-btn:hover) .corner-line.bottom,
        .corner-btn-wrapper:has(.corner-btn:focus-visible) .corner-line.bottom {
          animation: corner-line-bottom var(--speed) ease-in-out forwards;
          animation-delay: calc(var(--speed) * 2);
        }
        @keyframes corner-line-bottom { 100% { transform: rotate(0deg) scaleX(1); } }

        .corner-btn-wrapper:has(.corner-btn:hover) .corner-line.left,
        .corner-btn-wrapper:has(.corner-btn:focus-visible) .corner-line.left {
          animation: corner-line-left var(--speed) ease-in-out forwards;
          animation-delay: calc(var(--speed) * 2.4);
        }
        @keyframes corner-line-left { 100% { transform: scaleY(1); } }

        .corner-btn-wrapper:has(.corner-btn:hover) .corner-line.right,
        .corner-btn-wrapper:has(.corner-btn:focus-visible) .corner-line.right {
          animation: corner-line-right var(--speed) ease-in-out forwards;
          animation-delay: calc(var(--speed) * 1.4);
        }
        @keyframes corner-line-right { 100% { transform: rotate(0deg) scaleY(1); } }

        @media (prefers-reduced-motion: reduce) {
          .corner-btn-wrapper:has(.corner-btn:hover),
          .corner-btn-wrapper:has(.corner-btn:focus-visible),
          .corner-btn-wrapper:has(.corner-btn:hover) .corner-dot,
          .corner-btn-wrapper:has(.corner-btn:focus-visible) .corner-dot,
          .corner-btn-wrapper:has(.corner-btn:hover) .corner-line,
          .corner-btn-wrapper:has(.corner-btn:focus-visible) .corner-line {
            animation: none !important;
          }
          .corner-btn {
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
}

export default CornerButton;
