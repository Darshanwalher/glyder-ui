import type { ReactNode } from "react";
import { NavbarShrink } from "../components/ui/navbar/navbar-shrink";
import { NavbarHighlight } from "../components/ui/navbar/navbar-highlight";
import { FooterWordmark } from "../components/ui/footer/footer-wordmark";
import { FooterCurtain } from "../components/ui/footer/footer-curtain";
import { CardTilt } from "../components/ui/cards/card-tilt";
import { CardStack } from "../components/ui/cards/card-stack";
import { SpotlightCard } from "../components/ui/cards/spotlight-card";
import { MagneticButton } from "../components/ui/buttons/magnetic-button";
import { TextReveal } from "../components/ui/text/text-reveal";
import { Marquee } from "../components/ui/sections/marquee";
import { SmoothScroll } from "../components/ui/sections/smooth-scroll";
import { ScrollTextReveal } from "../components/ui/text/scroll-text-reveal";
import { CursorRevealList } from "../components/ui/cards/cursor-reveal-list";
import { ParallaxShowcase } from "../components/ui/sections/parallax-showcase";
import { ShimmerButton } from "../components/ui/buttons/shimmer-button";
import { BentoGlowGrid } from "../components/ui/cards/bento-glow-grid";
import { ScrambleText } from "../components/ui/text/scramble-text";
import { FloatingDock } from "../components/ui/navbar/floating-dock";

export interface PropDoc {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
}

export type AnimationEngine = "Motion" | "GSAP" | "Lenis" | "CSS";

export interface ComponentItem {
  slug: string;
  name: string;
  category: string;
  description: string;
  engine?: AnimationEngine;
  motion: boolean;
  dependencies: string[];
  usage: string;
  props: PropDoc[];
  cssNote?: string;
  view: ReactNode;
}

export const categoryMeta: Record<
  string,
  { label: string; description: string }
> = {
  navbar: {
    label: "Navbar",
    description: "Sticky bars and interactive navigation indicators.",
  },
  footer: {
    label: "Footer",
    description: "Closing bands with rising wordmarks and scroll reveals.",
  },
  cards: {
    label: "Cards",
    description: "Depth, tilt, spotlight, and expandable card stacks.",
  },
  buttons: {
    label: "Buttons",
    description: "Tactile triggers with spring-driven pointer physics.",
  },
  text: {
    label: "Text",
    description: "Staggered headline and word reveal choreography.",
  },
  sections: {
    label: "Sections",
    description: "Continuous layout strips and repeating content bands.",
  },
};

export const components: ComponentItem[] = [
  {
    slug: "navbar-shrink",
    name: "Shrinking pill",
    category: "navbar",
    description:
      "A sticky navigation bar that compresses into a centered floating pill once you scroll past its anchor.",
    motion: true,
    dependencies: ["motion"],
    usage: `import { NavbarShrink } from "@/components/ui/navbar/navbar-shrink";

export function Demo() {
  return (
    <div className="h-64 overflow-y-auto">
      <NavbarShrink brand="Motion Kit" links={["Docs", "Pricing", "Blog"]} />
      <p className="h-96 pt-12 text-center">Scroll inside to shrink the bar.</p>
    </div>
  );
}`,
    props: [
      {
        name: "brand",
        type: "string",
        defaultValue: '"Acme"',
        description: "Brand text rendered on the left side of the bar.",
      },
      {
        name: "links",
        type: "string[]",
        defaultValue: '["Docs", "Pricing", "Blog"]',
        description: "Navigation link labels rendered on the right.",
      },
    ],
    view: (
      <div className="h-44 w-full overflow-y-auto rounded-lg border border-border bg-surface-subtle/50 px-2">
        <NavbarShrink />
        <p className="h-96 pt-12 text-center text-sm text-fg-muted">
          Scroll inside this box
        </p>
      </div>
    ),
  },
  {
    slug: "navbar-highlight",
    name: "Sliding highlight",
    category: "navbar",
    description:
      "A segmented navigation pill where the cobalt active highlight glides smoothly between hovered or focused links.",
    motion: true,
    dependencies: ["motion"],
    usage: `import { NavbarHighlight } from "@/components/ui/navbar/navbar-highlight";

export function Demo() {
  return <NavbarHighlight links={["Home", "Work", "About", "Contact"]} />;
}`,
    props: [
      {
        name: "links",
        type: "string[]",
        defaultValue: '["Home", "Work", "About", "Contact"]',
        description: "Array of link labels inside the pill navigation bar.",
      },
    ],
    view: <NavbarHighlight />,
  },
  {
    slug: "footer-wordmark",
    name: "Rising wordmark",
    category: "footer",
    description:
      "An oversized footer brand mark whose letters stagger upward into view on scroll, honoring reduced motion.",
    motion: true,
    dependencies: ["motion"],
    usage: `import { FooterWordmark } from "@/components/ui/footer/footer-wordmark";

export function Demo() {
  return <FooterWordmark brand="MOTION" />;
}`,
    props: [
      {
        name: "brand",
        type: "string",
        defaultValue: '"ACME"',
        description: "Display wordmark split into animated characters.",
      },
    ],
    view: <FooterWordmark />,
  },
  {
    slug: "footer-curtain",
    name: "Curtain reveal",
    category: "footer",
    description:
      "A pure CSS sticky footer that stays tucked behind the main content until you reach the bottom of the scroll area.",
    motion: false,
    dependencies: [],
    usage: `import { FooterCurtain } from "@/components/ui/footer/footer-curtain";

export function Demo() {
  return (
    <FooterCurtain footer={<p className="text-2xl font-bold">See you soon</p>}>
      <div className="min-h-screen p-8">Main page content</div>
    </FooterCurtain>
  );
}`,
    props: [
      {
        name: "children",
        type: "React.ReactNode",
        description: "Foreground page content that slides over the footer.",
      },
      {
        name: "footer",
        type: "React.ReactNode",
        description: "Content revealed inside the sticky footer band.",
      },
    ],
    view: (
      <div className="h-44 w-full overflow-y-auto rounded-lg border border-border">
        <FooterCurtain footer={<p className="text-2xl font-bold">See you soon</p>}>
          <p className="h-64 p-4 text-sm text-[#14163a]">Scroll to the end</p>
        </FooterCurtain>
      </div>
    ),
  },
  {
    slug: "card-tilt",
    name: "Tilt card",
    category: "cards",
    description:
      "A perspective card that tilts smoothly toward the pointer using damped springs and resets on leave.",
    motion: true,
    dependencies: ["motion"],
    usage: `import { CardTilt } from "@/components/ui/cards/card-tilt";

export function Demo() {
  return (
    <CardTilt>
      <h3 className="text-lg font-bold">Tilt card</h3>
      <p className="mt-2 text-sm opacity-85">Move your cursor over me.</p>
    </CardTilt>
  );
}`,
    props: [
      {
        name: "children",
        type: "React.ReactNode",
        description: "Content displayed inside the tilting card surface.",
      },
    ],
    view: <CardTilt>Move your cursor over me.</CardTilt>,
  },
  {
    slug: "card-stack",
    name: "Stacked deck",
    category: "cards",
    description:
      "A layered deck of cards that fans outward on hover or click with accessible expanded state.",
    motion: true,
    dependencies: ["motion"],
    usage: `import { CardStack } from "@/components/ui/cards/card-stack";

export function Demo() {
  return <CardStack cards={["Plan", "Build", "Ship"]} />;
}`,
    props: [
      {
        name: "cards",
        type: "string[]",
        defaultValue: '["Plan", "Build", "Ship"]',
        description: "Labels for each card in the interactive deck.",
      },
    ],
    view: <CardStack />,
  },
  {
    slug: "spotlight-card",
    name: "Spotlight card",
    category: "cards",
    description:
      "A dark surface card illuminated by a radial cobalt spotlight gradient that tracks the pointer.",
    motion: true,
    dependencies: ["motion"],
    usage: `import { SpotlightCard } from "@/components/ui/cards/spotlight-card";

export function Demo() {
  return (
    <SpotlightCard>
      <p className="font-semibold">Spotlight</p>
      <p className="mt-1 text-sm opacity-75">Move your cursor here.</p>
    </SpotlightCard>
  );
}`,
    props: [
      {
        name: "children",
        type: "React.ReactNode",
        description: "Inner content rendered above the radial spotlight layer.",
      },
    ],
    view: <SpotlightCard>Move your cursor here.</SpotlightCard>,
  },
  {
    slug: "magnetic-button",
    name: "Magnetic button",
    category: "buttons",
    description:
      "A cobalt pill button that subtly pulls toward the cursor with spring physics and respects reduced motion.",
    motion: true,
    dependencies: ["motion"],
    usage: `import { MagneticButton } from "@/components/ui/buttons/magnetic-button";

export function Demo() {
  return <MagneticButton strength={0.35}>Hover me</MagneticButton>;
}`,
    props: [
      {
        name: "children",
        type: "React.ReactNode",
        description: "Button label or inner element.",
      },
      {
        name: "strength",
        type: "number",
        defaultValue: "0.35",
        description: "Multiplier controlling how far the button tracks the pointer.",
      },
    ],
    view: <MagneticButton>Hover me</MagneticButton>,
  },
  {
    slug: "text-reveal",
    name: "Text reveal",
    category: "text",
    description:
      "Splits a headline into words and rises each word sequentially through an overflow mask when scrolled into view.",
    motion: true,
    dependencies: ["motion"],
    usage: `import { TextReveal } from "@/components/ui/text/text-reveal";

export function Demo() {
  return <TextReveal text="Words rise into place" />;
}`,
    props: [
      {
        name: "text",
        type: "string",
        description: "Sentence or heading split by spaces and revealed word by word.",
      },
    ],
    view: <TextReveal text="Words rise into place" />,
  },
  {
    slug: "marquee",
    name: "Marquee",
    category: "sections",
    description:
      "A seamless infinite horizontal strip powered by CSS keyframes that automatically pauses under reduced motion.",
    motion: false,
    dependencies: [],
    cssNote: `@keyframes marquee {
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee-track {
    animation: none !important;
  }
}`,
    usage: `import { Marquee } from "@/components/ui/sections/marquee";

export function Demo() {
  return <Marquee items={["React", "Next.js", "Tailwind", "Motion"]} seconds={15} />;
}`,
    props: [
      {
        name: "items",
        type: "string[]",
        description: "Strings duplicated seamlessly across the horizontal loop.",
      },
      {
        name: "seconds",
        type: "number",
        defaultValue: "15",
        description: "Duration of one complete loop cycle in seconds.",
      },
    ],
    view: <Marquee items={["React", "Next.js", "Tailwind", "Motion"]} />,
  },
  {
    slug: "smooth-scroll",
    name: "Smooth scroll",
    category: "sections",
    description:
      "Inertial smooth scrolling powered by Lenis with a cobalt scroll progress bar and automatic reduced-motion bypass.",
    engine: "Lenis",
    motion: false,
    dependencies: ["lenis"],
    usage: `import { SmoothScroll } from "@/components/ui/sections/smooth-scroll";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScroll showProgress lerp={0.1}>
      {children}
    </SmoothScroll>
  );
}`,
    props: [
      {
        name: "children",
        type: "React.ReactNode",
        description: "Content wrapped inside the smooth-scrolling container.",
      },
      {
        name: "scoped",
        type: "boolean",
        defaultValue: "false",
        description: "Scopes smooth scroll inside an inner container instead of the window.",
      },
      {
        name: "showProgress",
        type: "boolean",
        defaultValue: "true",
        description: "Displays a thin cobalt progress bar synced to scroll progress.",
      },
      {
        name: "lerp",
        type: "number",
        defaultValue: "0.1",
        description: "Linear interpolation damping factor for wheel smoothing.",
      },
    ],
    view: (
      <SmoothScroll scoped>
        <div className="space-y-4 p-5 text-sm text-fg-muted">
          <p className="font-semibold text-fg">Scroll inside this panel ↓</p>
          <p>Lenis softens wheel velocity and drives the cobalt progress bar along the top edge.</p>
          <p>Switch on reduced motion in your OS and scrolling immediately reverts to native behavior.</p>
          <div className="rounded-xl bg-surface-subtle p-4 text-fg">Section 01 — Inertial feel</div>
          <div className="rounded-xl bg-surface-subtle p-4 text-fg">Section 02 — Progress synced</div>
          <div className="rounded-xl bg-surface-subtle p-4 text-fg">Section 03 — Scoped or global</div>
        </div>
      </SmoothScroll>
    ),
  },
  {
    slug: "scroll-text-reveal",
    name: "Scroll text reveal",
    category: "text",
    description:
      "Scrubbed GSAP ScrollTrigger headline where each word illuminates smoothly as you scroll past it.",
    engine: "GSAP",
    motion: false,
    dependencies: ["gsap", "@gsap/react"],
    usage: `import { ScrollTextReveal } from "@/components/ui/text/scroll-text-reveal";

export function Section() {
  return (
    <ScrollTextReveal text="Choreographed typography that responds directly to your scroll." />
  );
}`,
    props: [
      {
        name: "text",
        type: "string",
        description: "Headline split into words and illuminated progressively on scroll.",
      },
      {
        name: "className",
        type: "string",
        description: "Additional Tailwind classes applied to the paragraph element.",
      },
      {
        name: "scoped",
        type: "boolean",
        defaultValue: "false",
        description: "Runs inside an internal scroll box for contained previews.",
      },
    ],
    view: (
      <ScrollTextReveal
        scoped
        text="Choreographed typography that responds directly to your scroll."
      />
    ),
  },
  {
    slug: "cursor-reveal-list",
    name: "Cursor reveal list",
    category: "cards",
    description:
      "An editorial index list where a floating cobalt preview card glides smoothly behind the cursor with GSAP quickTo.",
    engine: "GSAP",
    motion: false,
    dependencies: ["gsap", "@gsap/react"],
    usage: `import { CursorRevealList } from "@/components/ui/cards/cursor-reveal-list";

export function Showcase() {
  return <CursorRevealList />;
}`,
    props: [
      {
        name: "items",
        type: "RevealListItem[]",
        defaultValue: "3 built-in items",
        description: "Array of rows containing title, meta, accentLabel, and gradient classes.",
      },
    ],
    view: <CursorRevealList />,
  },
  {
    slug: "parallax-showcase",
    name: "Parallax showcase",
    category: "sections",
    description:
      "Layered cards moving at independent depths driven by GSAP ScrollTrigger scrub with reduced-motion fallback.",
    engine: "GSAP",
    motion: false,
    dependencies: ["gsap", "@gsap/react"],
    usage: `import { ParallaxShowcase } from "@/components/ui/sections/parallax-showcase";

export function Section() {
  return <ParallaxShowcase />;
}`,
    props: [
      {
        name: "scoped",
        type: "boolean",
        defaultValue: "false",
        description: "Runs inside an internal scroll box for contained previews.",
      },
    ],
    view: <ParallaxShowcase scoped />,
  },
  {
    slug: "shimmer-button",
    name: "Shimmer button",
    category: "buttons",
    description:
      "A sleek pill button wrapped in a continuously rotating cobalt conic sheen with crisp spring press feedback.",
    engine: "Motion",
    motion: true,
    dependencies: ["motion", "lucide-react"],
    usage: `import { ShimmerButton } from "@/components/ui/buttons/shimmer-button";

export function Demo() {
  return <ShimmerButton>Launch preview</ShimmerButton>;
}`,
    props: [
      {
        name: "children",
        type: "React.ReactNode",
        description: "Label rendered inside the button.",
      },
      {
        name: "onClick",
        type: "() => void",
        description: "Optional click handler.",
      },
      {
        name: "className",
        type: "string",
        description: "Optional extra classes for layout or sizing.",
      },
    ],
    view: <ShimmerButton>Launch preview</ShimmerButton>,
  },
  {
    slug: "bento-glow-grid",
    name: "Bento glow grid",
    category: "cards",
    description:
      "An asymmetric three-tile Bento grid with soft cobalt hover glow, lifted springs, and subtle icon transitions.",
    engine: "Motion",
    motion: true,
    dependencies: ["motion", "lucide-react"],
    usage: `import { BentoGlowGrid } from "@/components/ui/cards/bento-glow-grid";

export function Features() {
  return <BentoGlowGrid />;
}`,
    props: [],
    view: <BentoGlowGrid />,
  },
  {
    slug: "scramble-text",
    name: "Scramble text",
    category: "text",
    description:
      "A kinetic character-decode headline that scrambles on mount, hover, or keyboard focus and respects reduced motion.",
    engine: "CSS",
    motion: false,
    dependencies: [],
    usage: `import { ScrambleText } from "@/components/ui/text/scramble-text";

export function HeroLabel() {
  return <ScrambleText text="SHIP WITH MOTION" />;
}`,
    props: [
      {
        name: "text",
        type: "string",
        description: "Target phrase revealed after the character scramble settles.",
      },
      {
        name: "playOnMount",
        type: "boolean",
        defaultValue: "true",
        description: "Automatically triggers the decode effect once on initial render.",
      },
      {
        name: "className",
        type: "string",
        description: "Additional Tailwind classes for sizing or color.",
      },
    ],
    view: <ScrambleText text="SHIP WITH MOTION" />,
  },
  {
    slug: "floating-dock",
    name: "Floating dock",
    category: "navbar",
    description:
      "A macOS-inspired magnification dock using Motion spring physics with smooth scaling and hover/focus tooltips.",
    engine: "Motion",
    motion: true,
    dependencies: ["motion", "lucide-react"],
    usage: `import { FloatingDock } from "@/components/ui/navbar/floating-dock";

export function DockBar() {
  return <FloatingDock />;
}`,
    props: [],
    view: <FloatingDock />,
  },
];

export function getCategories() {
  const seen = new Set<string>();
  const result: { slug: string; label: string; description: string; count: number }[] = [];
  for (const c of components) {
    if (seen.has(c.category)) continue;
    seen.add(c.category);
    const meta = categoryMeta[c.category] ?? {
      label: c.category,
      description: "",
    };
    result.push({
      slug: c.category,
      label: meta.label,
      description: meta.description,
      count: components.filter((item) => item.category === c.category).length,
    });
  }
  return result;
}
