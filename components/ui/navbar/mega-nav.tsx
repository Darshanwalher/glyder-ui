"use client";

import * as React from "react";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Buildings,
  CaretDown,
  ChartBar,
  ChatsCircle,
  Code,
  Cube,
  FileText,
  GraduationCap,
  Lightning,
  List,
  RocketLaunch,
  ShieldCheck,
  Sparkle,
  Users,
  X,
} from "@phosphor-icons/react";

const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

export type MegaNavIcon = React.ComponentType<{
  className?: string;
  "aria-hidden"?: boolean;
}>;

export interface MegaNavItem {
  title: string;
  description?: string;
  href: string;
  icon?: MegaNavIcon;
  badge?: string;
}

export interface MegaNavResourceGroup {
  title: string;
  links: MegaNavItem[];
}

export interface MegaNavProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  brandName?: string;
  brandHref?: string;
  logo?: React.ReactNode;
  features?: MegaNavItem[];
  useCases?: MegaNavItem[];
  resourceGroups?: MegaNavResourceGroup[];
  pricingHref?: string;
  loginHref?: string;
  ctaHref?: string;
  ctaLabel?: string;
}

type DesktopMenu = "features" | "use-cases" | "resources" | null;
type MobileSection = Exclude<DesktopMenu, null>;

const DEFAULT_FEATURES: MegaNavItem[] = [
  {
    title: "AI Automation",
    description: "Automate repetitive workflows with an intelligent execution layer.",
    href: "#automation",
    icon: Sparkle,
    badge: "New",
  },
  {
    title: "Real-time Analytics",
    description: "Turn live product activity into clear, actionable insights.",
    href: "#analytics",
    icon: ChartBar,
  },
  {
    title: "Workflow Builder",
    description: "Compose multi-step automations with a visual builder.",
    href: "#workflows",
    icon: Lightning,
  },
  {
    title: "Team Collaboration",
    description: "Coordinate work with comments, assignments, and roles.",
    href: "#teams",
    icon: Users,
  },
  {
    title: "API Access",
    description: "Connect custom applications directly to the platform.",
    href: "#api",
    icon: Code,
  },
  {
    title: "Advanced Security",
    description: "Protect every workflow with enterprise-ready controls.",
    href: "#security",
    icon: ShieldCheck,
  },
];

const DEFAULT_USE_CASES: MegaNavItem[] = [
  {
    title: "Startups",
    description: "Move from idea to repeatable operations without busywork.",
    href: "#startups",
    icon: RocketLaunch,
  },
  {
    title: "Agencies",
    description: "Manage multiple clients and workflows from one workspace.",
    href: "#agencies",
    icon: Briefcase,
  },
  {
    title: "Enterprise",
    description: "Deploy reliable workflows across larger organizations.",
    href: "#enterprise",
    icon: Buildings,
  },
];

const DEFAULT_RESOURCE_GROUPS: MegaNavResourceGroup[] = [
  {
    title: "Company",
    links: [
      { title: "About us", href: "#about", icon: Buildings },
      { title: "Careers", href: "#careers", icon: Briefcase },
      { title: "Contact", href: "#contact", icon: ChatsCircle },
    ],
  },
  {
    title: "Learn",
    links: [
      { title: "Blog", href: "#blog", icon: FileText },
      { title: "Documentation", href: "#docs", icon: Code },
      { title: "Community", href: "#community", icon: GraduationCap },
    ],
  },
];

function NavAction({
  href,
  children,
  variant = "primary",
  className,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "outline";
  className?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cx(
        "inline-flex h-9 items-center justify-center rounded-full px-4 text-sm font-medium transition-colors duration-150",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:focus-visible:outline-white",
        variant === "primary" &&
          "bg-zinc-950 text-white shadow-sm hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200",
        variant === "ghost" &&
          "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white",
        variant === "outline" &&
          "border border-zinc-200 bg-white text-zinc-950 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:hover:bg-zinc-900",
        className
      )}
    >
      {children}
    </a>
  );
}

function Brand({
  brandName,
  brandHref,
  logo,
  onNavigate,
}: {
  brandName: string;
  brandHref: string;
  logo?: React.ReactNode;
  onNavigate?: () => void;
}) {
  return (
    <a
      href={brandHref}
      onClick={onNavigate}
      className="relative z-10 flex shrink-0 items-center gap-2.5 text-base font-bold tracking-tight text-zinc-950 dark:text-white"
    >
      {logo ?? (
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950">
          <Cube className="h-4 w-4" aria-hidden />
        </span>
      )}
      <span>{brandName}</span>
    </a>
  );
}

function MenuTrigger({
  id,
  label,
  isOpen,
  onToggle,
  onOpen,
}: {
  id: string;
  label: string;
  isOpen: boolean;
  onToggle: () => void;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      aria-expanded={isOpen}
      aria-controls={id}
      onClick={onToggle}
      onFocus={onOpen}
      className={cx(
        "flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors",
        "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white",
        isOpen && "bg-zinc-100 text-zinc-950 dark:bg-zinc-900 dark:text-white"
      )}
    >
      {label}
      <CaretDown
        className={cx(
          "h-3.5 w-3.5 opacity-60 transition-transform duration-200",
          isOpen && "rotate-180"
        )}
        aria-hidden
      />
    </button>
  );
}

function DesktopDropdown({
  id,
  open,
  className,
  children,
}: {
  id: string;
  open: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      id={id}
      aria-hidden={!open}
      className={cx(
        "absolute left-0 top-full z-50 pt-3 transition-all duration-200",
        open
          ? "visible translate-y-0 opacity-100"
          : "pointer-events-none invisible translate-y-2 opacity-0",
        className
      )}
    >
      {children}
    </div>
  );
}

function MobileAccordion({
  title,
  value,
  openSection,
  onToggle,
  children,
}: {
  title: string;
  value: MobileSection;
  openSection: MobileSection | null;
  onToggle: (value: MobileSection) => void;
  children: React.ReactNode;
}) {
  const isOpen = openSection === value;
  const contentId = `mega-mobile-${value}-content`;

  return (
    <div className="border-b border-zinc-200 dark:border-zinc-800">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={() => onToggle(value)}
        className="flex w-full items-center justify-between py-4 text-sm font-medium text-zinc-950 dark:text-white"
      >
        {title}
        <CaretDown
          className={cx(
            "h-4 w-4 text-zinc-500 transition-transform duration-200",
            isOpen && "rotate-180"
          )}
          aria-hidden
        />
      </button>
      <div
        id={contentId}
        className={cx(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
          isOpen
            ? "grid-rows-[1fr] pb-4 opacity-100"
            : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="ml-2 flex flex-col gap-1 border-l border-zinc-200 pl-3 dark:border-zinc-800">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export function MegaNav({
  brandName = "Acme",
  brandHref = "#home",
  logo,
  features = DEFAULT_FEATURES,
  useCases = DEFAULT_USE_CASES,
  resourceGroups = DEFAULT_RESOURCE_GROUPS,
  pricingHref = "#pricing",
  loginHref = "#login",
  ctaHref = "#signup",
  ctaLabel = "Get Started",
  className,
  ...props
}: MegaNavProps) {
  const [openMenu, setOpenMenu] = React.useState<DesktopMenu>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [mobileSection, setMobileSection] = React.useState<MobileSection | null>(null);
  const navRef = React.useRef<HTMLElement>(null);
  const menuBtnRef = React.useRef<HTMLButtonElement>(null);
  const closeBtnRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenMenu(null);
      if (mobileOpen) {
        setMobileOpen(false);
        requestAnimationFrame(() => menuBtnRef.current?.focus());
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  React.useEffect(() => {
    if (mobileOpen) {
      requestAnimationFrame(() => closeBtnRef.current?.focus());
    }
  }, [mobileOpen]);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileSection(null);
    requestAnimationFrame(() => menuBtnRef.current?.focus());
  };

  const toggleDesktopMenu = (menu: Exclude<DesktopMenu, null>) => {
    setOpenMenu((current) => (current === menu ? null : menu));
  };

  const toggleMobileSection = (section: MobileSection) => {
    setMobileSection((current) => (current === section ? null : section));
  };

  return (
    <header
      {...props}
      ref={navRef}
      className={cx(
        "relative z-40 w-full rounded-2xl border border-zinc-200 bg-white/85 px-4 backdrop-blur-xl sm:px-6",
        "dark:border-zinc-800 dark:bg-zinc-950/85",
        className
      )}
      onMouseLeave={(e) => {
        setOpenMenu(null);
        props.onMouseLeave?.(e);
      }}
    >
      <div className="flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Brand brandName={brandName} brandHref={brandHref} logo={logo} />

          <nav aria-label="Primary navigation" className="hidden items-center lg:flex">
            <ul className="flex items-center gap-0.5">
              <li className="relative" onMouseEnter={() => setOpenMenu("features")}>
                <MenuTrigger
                  id="mega-features"
                  label="Features"
                  isOpen={openMenu === "features"}
                  onToggle={() => toggleDesktopMenu("features")}
                  onOpen={() => setOpenMenu("features")}
                />
                <DesktopDropdown
                  id="mega-features"
                  open={openMenu === "features"}
                  className="w-[620px]"
                >
                  <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950">
                    <div className="grid grid-cols-2 gap-1.5">
                      {features.map((item) => {
                        const Icon = item.icon;
                        return (
                          <a
                            key={item.title}
                            href={item.href}
                            className="group/item flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900"
                          >
                            {Icon && (
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors group-hover/item:border-zinc-950 group-hover/item:bg-zinc-950 group-hover/item:text-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:group-hover/item:border-white dark:group-hover/item:bg-white dark:group-hover/item:text-zinc-950">
                                <Icon className="h-4 w-4" aria-hidden />
                              </span>
                            )}
                            <span className="min-w-0">
                              <span className="flex items-center gap-2">
                                <span className="text-sm font-semibold text-zinc-950 dark:text-white">
                                  {item.title}
                                </span>
                                {item.badge && (
                                  <span className="rounded-full border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                                    {item.badge}
                                  </span>
                                )}
                              </span>
                              {item.description && (
                                <span className="mt-0.5 block text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                                  {item.description}
                                </span>
                              )}
                            </span>
                          </a>
                        );
                      })}
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-zinc-100 px-2 pt-3 dark:border-zinc-800">
                      <span className="text-xs text-zinc-500 dark:text-zinc-400">
                        Need a custom deployment?
                      </span>
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-950 hover:underline dark:text-white"
                      >
                        Contact sales
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                      </a>
                    </div>
                  </div>
                </DesktopDropdown>
              </li>

              <li className="relative" onMouseEnter={() => setOpenMenu("use-cases")}>
                <MenuTrigger
                  id="mega-use-cases"
                  label="Use Cases"
                  isOpen={openMenu === "use-cases"}
                  onToggle={() => toggleDesktopMenu("use-cases")}
                  onOpen={() => setOpenMenu("use-cases")}
                />
                <DesktopDropdown
                  id="mega-use-cases"
                  open={openMenu === "use-cases"}
                  className="w-[380px]"
                >
                  <div className="rounded-2xl border border-zinc-200 bg-white p-3 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950">
                    <div className="flex flex-col gap-1">
                      {useCases.map((item) => {
                        const Icon = item.icon;
                        return (
                          <a
                            key={item.title}
                            href={item.href}
                            className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900"
                          >
                            {Icon && (
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                                <Icon className="h-4 w-4" aria-hidden />
                              </span>
                            )}
                            <span>
                              <span className="block text-sm font-semibold text-zinc-950 dark:text-white">
                                {item.title}
                              </span>
                              {item.description && (
                                <span className="mt-0.5 block text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                                  {item.description}
                                </span>
                              )}
                            </span>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </DesktopDropdown>
              </li>

              <li>
                <a
                  href={pricingHref}
                  className="inline-flex rounded-full px-3.5 py-1.5 text-[13px] font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
                >
                  Pricing
                </a>
              </li>

              <li className="relative" onMouseEnter={() => setOpenMenu("resources")}>
                <MenuTrigger
                  id="mega-resources"
                  label="Resources"
                  isOpen={openMenu === "resources"}
                  onToggle={() => toggleDesktopMenu("resources")}
                  onOpen={() => setOpenMenu("resources")}
                />
                <DesktopDropdown
                  id="mega-resources"
                  open={openMenu === "resources"}
                  className="left-auto right-0 w-[560px]"
                >
                  <div className="grid grid-cols-3 gap-5 rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950">
                    <div className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
                      <div>
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-950 text-white dark:bg-white dark:text-zinc-950">
                          <BookOpen className="h-4 w-4" aria-hidden />
                        </span>
                        <h4 className="mt-3 text-sm font-semibold text-zinc-950 dark:text-white">
                          2026 Report
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                          Patterns shaping modern product teams.
                        </p>
                      </div>
                      <a
                        href="#report"
                        className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-zinc-950 hover:underline dark:text-white"
                      >
                        Read more
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                      </a>
                    </div>

                    <div className="col-span-2 grid grid-cols-2 gap-4">
                      {resourceGroups.map((group) => (
                        <div key={group.title} className="flex flex-col gap-1">
                          <h4 className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                            {group.title}
                          </h4>
                          {group.links.map((item) => {
                            const Icon = item.icon;
                            return (
                              <a
                                key={item.title}
                                href={item.href}
                                className="flex items-center gap-2 rounded-lg p-2 text-sm text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
                              >
                                {Icon && (
                                  <Icon
                                    className="h-4 w-4 text-zinc-400"
                                    aria-hidden
                                  />
                                )}
                                {item.title}
                              </a>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  </div>
                </DesktopDropdown>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 lg:flex">
            <NavAction href={loginHref} variant="ghost">
              Log in
            </NavAction>
            <NavAction href={ctaHref}>{ctaLabel}</NavAction>
          </div>

          <button
            ref={menuBtnRef}
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-zinc-700 transition-colors hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900 lg:hidden"
          >
            <List className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={closeMobile}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-sm flex-col bg-white p-6 shadow-2xl dark:bg-zinc-950"
          >
            <div className="mb-6 flex items-center justify-between">
              <Brand
                brandName={brandName}
                brandHref={brandHref}
                logo={logo}
                onNavigate={closeMobile}
              />
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeMobile}
                aria-label="Close navigation menu"
                className="flex h-9 w-9 items-center justify-center rounded-xl text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="-mx-6 flex-1 overflow-y-auto px-6">
              <MobileAccordion
                title="Features"
                value="features"
                openSection={mobileSection}
                onToggle={toggleMobileSection}
              >
                {features.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.title}
                      href={item.href}
                      onClick={closeMobile}
                      className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
                    >
                      {Icon && <Icon className="h-4 w-4" aria-hidden />}
                      <span>{item.title}</span>
                    </a>
                  );
                })}
              </MobileAccordion>

              <MobileAccordion
                title="Use Cases"
                value="use-cases"
                openSection={mobileSection}
                onToggle={toggleMobileSection}
              >
                {useCases.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.title}
                      href={item.href}
                      onClick={closeMobile}
                      className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
                    >
                      {Icon && <Icon className="h-4 w-4" aria-hidden />}
                      <span>{item.title}</span>
                    </a>
                  );
                })}
              </MobileAccordion>

              <a
                href={pricingHref}
                onClick={closeMobile}
                className="block border-b border-zinc-200 py-4 text-sm font-medium text-zinc-950 dark:border-zinc-800 dark:text-white"
              >
                Pricing
              </a>

              <MobileAccordion
                title="Resources"
                value="resources"
                openSection={mobileSection}
                onToggle={toggleMobileSection}
              >
                {resourceGroups.flatMap((group) =>
                  group.links.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={`${group.title}-${item.title}`}
                        href={item.href}
                        onClick={closeMobile}
                        className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
                      >
                        {Icon && <Icon className="h-4 w-4" aria-hidden />}
                        <span>{item.title}</span>
                      </a>
                    );
                  })
                )}
              </MobileAccordion>
            </nav>

            <div className="mt-auto grid grid-cols-2 gap-3 pt-6">
              <NavAction href={loginHref} variant="outline" className="w-full" onClick={closeMobile}>
                Log in
              </NavAction>
              <NavAction href={ctaHref} className="w-full" onClick={closeMobile}>
                {ctaLabel}
              </NavAction>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}

export default MegaNav;
