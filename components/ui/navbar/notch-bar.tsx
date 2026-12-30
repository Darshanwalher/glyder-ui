"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  CalendarBlank,
  CreditCard,
  House,
  Lightning,
  List,
  Moon,
  Sun,
  User,
  X,
} from "@phosphor-icons/react";

const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

export interface NotchNavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
}

export interface NotchBarProps extends React.HTMLAttributes<HTMLElement> {
  logo?: React.ReactNode;
  leftLinks?: NotchNavItem[];
  rightLinks?: NotchNavItem[];
  loginHref?: string;
  ctaLabel?: string;
  ctaHref?: string;
  /** Pin to the top of the viewport. Defaults to false for easy embedding. */
  fixed?: boolean;
  /** Optional controlled dark state for the built-in theme button. */
  isDark?: boolean;
  onThemeToggle?: () => void;
}

const DEFAULT_LEFT: NotchNavItem[] = [
  { label: "Home", href: "#home", icon: House },
  { label: "About", href: "#about", icon: User },
  { label: "Events", href: "#events", icon: CalendarBlank },
];

const DEFAULT_RIGHT: NotchNavItem[] = [
  { label: "Sponsors", href: "#sponsors", icon: Lightning },
  { label: "Pricing", href: "#pricing", icon: CreditCard },
];

function DefaultMark() {
  return (
    <span
      className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-950 text-white transition-transform duration-200 group-hover:scale-105 dark:bg-white dark:text-zinc-950"
      aria-hidden
    >
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
        <path
          d="M2.5 11.5L6 4.5L9 9.5L11.5 6L13.5 11.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function NotchLink({ href, icon: Icon, label }: NotchNavItem) {
  return (
    <a
      href={href}
      className="group flex items-center gap-1.5 whitespace-nowrap text-[13px] font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
    >
      <Icon
        className="h-4 w-4 opacity-70 transition-opacity group-hover:opacity-100"
        aria-hidden
      />
      <span>{label}</span>
    </a>
  );
}

export function NotchBar({
  logo,
  leftLinks = DEFAULT_LEFT,
  rightLinks = DEFAULT_RIGHT,
  loginHref = "/login",
  ctaLabel = "Sign up",
  ctaHref = "/signup",
  fixed = false,
  isDark: controlledDark,
  onThemeToggle,
  className,
  ...props
}: NotchBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [localDark, setLocalDark] = useState(false);
  const reduce = useReducedMotion();

  const dark = controlledDark ?? localDark;
  const handleToggleTheme = () => {
    if (onThemeToggle) {
      onThemeToggle();
    } else {
      setLocalDark((prev) => !prev);
    }
  };

  return (
    <div className={cx("relative w-full", fixed ? "fixed inset-x-0 top-0 z-50" : "")}>
      <header
        className={cx("relative z-20 flex h-16 w-full px-0", className)}
        {...props}
      >
        {/* Left side rail */}
        <div className="relative z-20 h-10 min-w-0 flex-1 bg-zinc-50 dark:bg-black">
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
            aria-hidden
          >
            <line
              x1="0"
              y1="39.5"
              x2="100%"
              y2="39.5"
              stroke="currentColor"
              strokeOpacity={0.12}
              strokeWidth={1}
              className="text-zinc-900 dark:text-zinc-100"
            />
            <line
              x1="0"
              y1="36.5"
              x2="100%"
              y2="36.5"
              stroke="currentColor"
              strokeOpacity={0.05}
              strokeWidth={0.75}
              className="text-zinc-900 dark:text-zinc-100"
            />
          </svg>
        </div>

        {/* Recessed 3-slice center notch */}
        <div className="relative z-10 -ml-px flex h-16 shrink-0">
          {/* Left curve */}
          <div className="relative h-full w-[50px] shrink-0">
            <div
              className="absolute inset-0 bg-zinc-50 dark:bg-black"
              style={{
                clipPath: "path('M0 0 H50 V64 C25 64 25 40 0 40 Z')",
              }}
            />
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 50 64"
              aria-hidden
            >
              <path
                d="M0 39.5 C25 39.5 25 63.5 50 63.5"
                fill="none"
                stroke="currentColor"
                strokeOpacity={0.12}
                strokeWidth={1}
                className="text-zinc-900 dark:text-zinc-100"
              />
              <path
                d="M0 36.5 C25 36.5 25 60.5 50 60.5"
                fill="none"
                stroke="currentColor"
                strokeOpacity={0.05}
                strokeWidth={0.75}
                className="text-zinc-900 dark:text-zinc-100"
              />
            </svg>
          </div>

          {/* Center content slice */}
          <div className="relative -ml-px h-full min-w-0 flex-1 bg-zinc-50 dark:bg-black">
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              preserveAspectRatio="none"
              aria-hidden
            >
              <line
                x1="0"
                y1="63.5"
                x2="100%"
                y2="63.5"
                stroke="currentColor"
                strokeOpacity={0.12}
                strokeWidth={1}
                className="text-zinc-900 dark:text-zinc-100"
              />
              <line
                x1="0"
                y1="60.5"
                x2="100%"
                y2="60.5"
                stroke="currentColor"
                strokeOpacity={0.05}
                strokeWidth={0.75}
                className="text-zinc-900 dark:text-zinc-100"
              />
            </svg>

            <div className="relative flex h-full w-full items-center justify-between gap-4 px-3 md:gap-7 md:px-6">
              {/* Desktop left nav */}
              <nav
                aria-label="Primary left"
                className="hidden shrink-0 items-center gap-5 md:flex"
              >
                {leftLinks.map((item) => (
                  <NotchLink key={item.label} {...item} />
                ))}
              </nav>

              {/* Mobile menu toggle */}
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-700 transition-colors hover:bg-zinc-200/70 dark:text-zinc-300 dark:hover:bg-zinc-800 md:hidden"
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" aria-hidden />
                ) : (
                  <List className="h-4 w-4" aria-hidden />
                )}
              </button>

              {/* Center brand mark */}
              <a
                href="/"
                className="group mx-1 flex shrink-0 items-center justify-center"
                aria-label="Home"
              >
                {logo ?? <DefaultMark />}
              </a>

              {/* Desktop right nav */}
              <nav
                aria-label="Primary right"
                className="hidden shrink-0 items-center gap-5 md:flex"
              >
                {rightLinks.map((item) => (
                  <NotchLink key={item.label} {...item} />
                ))}

                <div className="flex shrink-0 items-center gap-3 border-l border-zinc-200 pl-4 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={handleToggleTheme}
                    aria-label="Toggle theme preview"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-zinc-200/70 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                  >
                    {dark ? (
                      <Sun className="h-4 w-4" aria-hidden />
                    ) : (
                      <Moon className="h-4 w-4" aria-hidden />
                    )}
                  </button>
                  <a
                    href={loginHref}
                    className="whitespace-nowrap text-[13px] font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                  >
                    Log in
                  </a>
                  <a
                    href={ctaHref}
                    className="whitespace-nowrap rounded-full bg-zinc-950 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                  >
                    {ctaLabel}
                  </a>
                </div>
              </nav>

              {/* Mobile theme button */}
              <button
                type="button"
                onClick={handleToggleTheme}
                aria-label="Toggle theme preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-zinc-700 transition-colors hover:bg-zinc-200/70 dark:text-zinc-300 dark:hover:bg-zinc-800 md:hidden"
              >
                {dark ? (
                  <Sun className="h-4 w-4" aria-hidden />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden />
                )}
              </button>
            </div>
          </div>

          {/* Right curve */}
          <div className="relative -ml-px h-full w-[50px] shrink-0">
            <div
              className="absolute inset-0 bg-zinc-50 dark:bg-black"
              style={{
                clipPath: "path('M0 0 H50 V40 C25 40 25 64 0 64 Z')",
              }}
            />
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 50 64"
              aria-hidden
            >
              <path
                d="M0 63.5 C25 63.5 25 39.5 50 39.5"
                fill="none"
                stroke="currentColor"
                strokeOpacity={0.12}
                strokeWidth={1}
                className="text-zinc-900 dark:text-zinc-100"
              />
              <path
                d="M0 60.5 C25 60.5 25 36.5 50 36.5"
                fill="none"
                stroke="currentColor"
                strokeOpacity={0.05}
                strokeWidth={0.75}
                className="text-zinc-900 dark:text-zinc-100"
              />
            </svg>
          </div>
        </div>

        {/* Right side rail */}
        <div className="relative z-20 -ml-px h-10 min-w-0 flex-1 bg-zinc-50 dark:bg-black">
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
            aria-hidden
          >
            <line
              x1="0"
              y1="39.5"
              x2="100%"
              y2="39.5"
              stroke="currentColor"
              strokeOpacity={0.12}
              strokeWidth={1}
              className="text-zinc-900 dark:text-zinc-100"
            />
            <line
              x1="0"
              y1="36.5"
              x2="100%"
              y2="36.5"
              stroke="currentColor"
              strokeOpacity={0.05}
              strokeWidth={0.75}
              className="text-zinc-900 dark:text-zinc-100"
            />
          </svg>
        </div>
      </header>

      {/* Mobile menu dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-16 z-30 border-b border-zinc-200 bg-zinc-50 p-4 shadow-lg dark:border-zinc-800 dark:bg-black md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {[...leftLinks, ...rightLinks].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 rounded-lg p-3 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-200/70 dark:text-zinc-200 dark:hover:bg-zinc-900"
                >
                  <item.icon className="h-4 w-4 opacity-70" aria-hidden />
                  <span>{item.label}</span>
                </a>
              ))}
              <div className="my-2 h-px bg-zinc-200 dark:bg-zinc-800" />
              <a
                href={loginHref}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg p-3 text-sm font-medium text-zinc-700 hover:bg-zinc-200/70 dark:text-zinc-300 dark:hover:bg-zinc-900"
              >
                Log in
              </a>
              <a
                href={ctaHref}
                onClick={() => setMobileOpen(false)}
                className="mt-1 rounded-full bg-zinc-950 p-3 text-center text-sm font-semibold text-white dark:bg-white dark:text-zinc-950"
              >
                {ctaLabel}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default NotchBar;
