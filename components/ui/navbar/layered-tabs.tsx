"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

export interface LayeredTabItem {
  title: string;
  value: string;
  content?: React.ReactNode;
}

export interface LayeredTabsProps {
  tabs: LayeredTabItem[];
  containerClassName?: string;
  activeTabClassName?: string;
  tabClassName?: string;
  contentClassName?: string;
}

export function LayeredTabs({
  tabs: propTabs,
  containerClassName,
  activeTabClassName,
  tabClassName,
  contentClassName,
}: LayeredTabsProps) {
  const [active, setActive] = useState<LayeredTabItem>(propTabs[0]);
  const [tabs, setTabs] = useState<LayeredTabItem[]>(propTabs);
  const [hovering, setHovering] = useState(false);
  const reduce = useReducedMotion();

  const moveSelectedTabToTop = (idx: number) => {
    const next = [...propTabs];
    const [selected] = next.splice(idx, 1);
    next.unshift(selected);
    setTabs(next);
    setActive(selected);
  };

  return (
    <div className="w-full">
      <div
        role="tablist"
        aria-label="Layered tabs"
        className={cx(
          "relative flex w-full max-w-full flex-row flex-wrap items-center gap-1.5 overflow-x-auto pb-1",
          containerClassName
        )}
      >
        {propTabs.map((tab, idx) => {
          const isActive = active.value === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => moveSelectedTabToTop(idx)}
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
              className={cx(
                "relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                isActive
                  ? "text-white dark:text-zinc-950"
                  : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white",
                tabClassName
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="layered-tab-pill"
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 360, damping: 30 }
                  }
                  className={cx(
                    "absolute inset-0 rounded-full bg-zinc-950 dark:bg-white",
                    activeTabClassName
                  )}
                />
              )}
              <span className="relative z-10 whitespace-nowrap">{tab.title}</span>
            </button>
          );
        })}
      </div>

      <div className={cx("relative mt-8 h-[270px] w-full sm:h-[300px]", contentClassName)}>
        {tabs.map((tab, idx) => {
          const isTop = tab.value === tabs[0].value;
          return (
            <motion.div
              key={tab.value}
              layoutId={tab.value}
              role="tabpanel"
              aria-hidden={!isTop}
              style={{
                scale: 1 - idx * 0.055,
                top: hovering ? idx * -22 : idx * -10,
                zIndex: -idx,
                opacity: idx < 3 ? 1 - idx * 0.18 : 0,
              }}
              animate={
                reduce
                  ? undefined
                  : {
                      y: isTop ? [0, 14, 0] : 0,
                    }
              }
              transition={
                reduce ? { duration: 0 } : { duration: 0.35, ease: "easeOut" }
              }
              className="absolute left-0 top-0 h-full w-full origin-top"
            >
              {tab.content}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function TabMockup({
  title,
  subtitle,
  bars,
}: {
  title: string;
  subtitle: string;
  bars: number[];
}) {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-6 text-white shadow-xl dark:border-zinc-700">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xl font-bold tracking-tight sm:text-2xl">{title}</p>
          <p className="mt-1 text-xs text-zinc-400 sm:text-sm">{subtitle}</p>
        </div>
        <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-200">
          Preview
        </span>
      </div>

      {/* Built-in UI preview card (no external image dependency) */}
      <div className="mt-6 flex-1 rounded-xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm">
        <div className="flex items-center gap-1.5 pb-3">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </div>
        <div className="flex h-24 items-end gap-2 sm:h-28">
          {bars.map((height, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-md bg-gradient-to-t from-white/15 to-white/75"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const defaultDemoTabs: LayeredTabItem[] = [
  {
    title: "Product",
    value: "product",
    content: (
      <TabMockup
        title="Product overview"
        subtitle="Track releases, adoption, and active workflows."
        bars={[38, 62, 54, 78, 68, 92, 84, 96]}
      />
    ),
  },
  {
    title: "Services",
    value: "services",
    content: (
      <TabMockup
        title="Services health"
        subtitle="Monitor uptime and latency across every region."
        bars={[82, 88, 76, 94, 90, 86, 96, 92]}
      />
    ),
  },
  {
    title: "Playground",
    value: "playground",
    content: (
      <TabMockup
        title="Interactive playground"
        subtitle="Experiment with spring physics and layout timing."
        bars={[24, 48, 70, 52, 86, 60, 74, 44]}
      />
    ),
  },
  {
    title: "Content",
    value: "content",
    content: (
      <TabMockup
        title="Content pipeline"
        subtitle="Draft, review, and publish documentation cleanly."
        bars={[55, 65, 50, 72, 80, 68, 88, 76]}
      />
    ),
  },
];

export function LayeredTabsDemo() {
  return (
    <div className="w-full max-w-2xl py-4">
      <LayeredTabs tabs={defaultDemoTabs} />
    </div>
  );
}

export default LayeredTabs;
