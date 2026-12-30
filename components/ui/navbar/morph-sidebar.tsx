"use client";

import React, { createContext, useContext, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Gear,
  List,
  SignOut,
  SquaresFour,
  UserCircle,
  X,
} from "@phosphor-icons/react";

const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

export interface RailLinkItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

interface SidebarContextValue {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  animate: boolean;
}

const SidebarContext = createContext<SidebarContextValue | undefined>(
  undefined
);

export function useMorphSidebar() {
  const ctx = useContext(SidebarContext);
  if (!ctx) {
    throw new Error("useMorphSidebar must be used within a MorphSidebar");
  }
  return ctx;
}

export function MorphSidebar({
  children,
  open: openProp,
  setOpen: setOpenProp,
  animate = true,
}: {
  children: React.ReactNode;
  open?: boolean;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  animate?: boolean;
}) {
  const [openState, setOpenState] = useState(false);
  const open = openProp ?? openState;
  const setOpen = setOpenProp ?? setOpenState;

  return (
    <SidebarContext.Provider value={{ open, setOpen, animate }}>
      {children}
    </SidebarContext.Provider>
  );
}

export function MorphSidebarBody({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <DesktopRail className={className}>{children}</DesktopRail>
      <MobileRail className={className}>{children}</MobileRail>
    </>
  );
}

function DesktopRail({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const { open, setOpen, animate } = useMorphSidebar();
  const reduce = useReducedMotion();

  return (
    <motion.aside
      aria-label="Workspace sidebar"
      className={cx(
        "hidden h-full shrink-0 flex-col bg-zinc-100 px-3 py-4 dark:bg-zinc-900 md:flex",
        className
      )}
      animate={{
        width: animate ? (open ? 228 : 60) : 228,
      }}
      transition={
        reduce ? { duration: 0 } : { type: "spring", stiffness: 340, damping: 32 }
      }
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocusCapture={() => setOpen(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setOpen(false);
        }
      }}
    >
      {children}
    </motion.aside>
  );
}

function MobileRail({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const { open, setOpen } = useMorphSidebar();
  const reduce = useReducedMotion();

  return (
    <div className="flex w-full items-center justify-between border-b border-zinc-200 bg-zinc-100 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900 md:hidden">
      <span className="text-xs font-semibold tracking-tight text-zinc-900 dark:text-white">
        Workspace
      </span>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close sidebar" : "Open sidebar"}
        aria-expanded={open}
        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-700 hover:bg-zinc-200/70 dark:text-zinc-200 dark:hover:bg-zinc-800"
      >
        <List className="h-4 w-4" aria-hidden />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? false : { x: "-100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { x: "-100%", opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className={cx(
              "fixed inset-0 z-50 flex flex-col justify-between bg-white p-6 dark:bg-zinc-950",
              className
            )}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close sidebar"
              className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function MorphSidebarLink({
  link,
  className,
}: {
  link: RailLinkItem;
  className?: string;
}) {
  const { open, animate } = useMorphSidebar();
  const visible = !animate || open;

  return (
    <a
      href={link.href}
      className={cx(
        "group/sidebar flex items-center gap-3 rounded-lg px-2 py-2 text-sm text-zinc-700 transition-colors hover:bg-zinc-200/70 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white",
        className
      )}
    >
      <span className="flex h-5 w-5 shrink-0 items-center justify-center">
        {link.icon}
      </span>
      <motion.span
        animate={{
          opacity: visible ? 1 : 0,
          display: visible ? "inline-block" : "none",
        }}
        transition={{ duration: 0.15 }}
        className="whitespace-pre font-medium transition-transform duration-150 group-hover/sidebar:translate-x-0.5"
      >
        {link.label}
      </motion.span>
    </a>
  );
}

const defaultLinks: RailLinkItem[] = [
  {
    label: "Dashboard",
    href: "#dashboard",
    icon: <SquaresFour className="h-5 w-5" aria-hidden />,
  },
  {
    label: "Profile",
    href: "#profile",
    icon: <UserCircle className="h-5 w-5" aria-hidden />,
  },
  {
    label: "Settings",
    href: "#settings",
    icon: <Gear className="h-5 w-5" aria-hidden />,
  },
  {
    label: "Sign out",
    href: "#logout",
    icon: <SignOut className="h-5 w-5" aria-hidden />,
  },
];

export function MorphSidebarDemo({
  brandName = "Glyder Studio",
  userName = "Alex Morgan",
  userInitials = "AM",
  links = defaultLinks,
}: {
  brandName?: string;
  userName?: string;
  userInitials?: string;
  links?: RailLinkItem[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex h-[320px] w-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 md:flex-row">
      <MorphSidebar open={open} setOpen={setOpen}>
        <MorphSidebarBody className="justify-between gap-6">
          <div className="flex flex-1 flex-col overflow-y-auto overflow-x-hidden">
            <a
              href="#home"
              className="flex items-center gap-2.5 px-1.5 py-1 text-sm font-bold text-zinc-950 dark:text-white"
            >
              <span className="h-5 w-6 shrink-0 rounded-bl-sm rounded-br-lg rounded-tl-lg rounded-tr-sm bg-zinc-950 dark:bg-white" />
              {open && <span className="whitespace-pre">{brandName}</span>}
            </a>

            <div className="mt-6 flex flex-col gap-1">
              {links.map((link) => (
                <MorphSidebarLink key={link.label} link={link} />
              ))}
            </div>
          </div>

          <MorphSidebarLink
            link={{
              label: userName,
              href: "#profile",
              icon: (
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-zinc-950 text-[10px] font-bold text-white dark:bg-white dark:text-zinc-950">
                  {userInitials}
                </span>
              ),
            }}
          />
        </MorphSidebarBody>
      </MorphSidebar>

      <div className="flex flex-1 p-2 md:p-0">
        <div className="flex h-full w-full flex-1 flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950 md:rounded-l-2xl md:rounded-r-none md:border-y-0 md:border-r-0 md:p-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="h-14 rounded-xl border border-zinc-100 bg-zinc-50 dark:border-zinc-800/80 dark:bg-zinc-900"
              />
            ))}
          </div>
          <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
            {[0, 1].map((idx) => (
              <div
                key={idx}
                className="rounded-xl border border-zinc-100 bg-zinc-50 dark:border-zinc-800/80 dark:bg-zinc-900"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MorphSidebarDemo;
