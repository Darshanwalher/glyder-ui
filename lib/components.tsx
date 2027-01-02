import type { ReactNode } from "react";
import { NavbarShrink } from "../components/ui/navbar/navbar-shrink";
import { NavbarHighlight } from "../components/ui/navbar/navbar-highlight";
import { FooterWordmark } from "../components/ui/footer/footer-wordmark";
import { FooterCurtain } from "../components/ui/footer/footer-curtain";
import { CardTilt } from "../components/ui/cards/card-tilt";
import { CardStack } from "../components/ui/cards/card-stack";
import { SpotlightCard } from "../components/ui/cards/spotlight-card";
import { MagneticButton } from "../components/ui/buttons/magnetic-button";
import { Marquee } from "../components/ui/sections/marquee";
import { ScrollTextReveal } from "../components/ui/text/scroll-text-reveal";
import { CursorRevealList } from "../components/ui/cards/cursor-reveal-list";
import { ParallaxShowcase } from "../components/ui/sections/parallax-showcase";
import { ShimmerButton } from "../components/ui/buttons/shimmer-button";
import { BentoGlowGrid } from "../components/ui/cards/bento-glow-grid";
import { ScrambleText } from "../components/ui/text/scramble-text";
import { FloatingDock } from "../components/ui/navbar/floating-dock";
import { LiquidButton } from "../components/ui/buttons/liquid-button";
import { CornerButton } from "../components/ui/buttons/corner-button";
import { LiquidMetalButton } from "../components/ui/buttons/liquid-metal-button";
import { CreepyButton } from "../components/ui/buttons/creepy-button";
import { NotchBar } from "../components/ui/navbar/notch-bar";
import { MegaNav } from "../components/ui/navbar/mega-nav";
import { MorphSidebarDemo } from "../components/ui/navbar/morph-sidebar";
import { LayeredTabsDemo } from "../components/ui/navbar/layered-tabs";
import { ShutterNav } from "../components/ui/navbar/shutter-nav";
import { OrbitIsland } from "../components/ui/navbar/orbit-island";
import { CommandBarNav } from "../components/ui/navbar/command-bar-nav";
import { AuroraGlide } from "../components/ui/navbar/aurora-glide";
import { EclipseReveal } from "../components/ui/navbar/eclipse-reveal";
import { SilkString } from "../components/ui/navbar/silk-string";
import { VoltWave } from "../components/ui/navbar/volt-wave";
import { FocusFrame } from "../components/ui/navbar/focus-frame";
import { SilkRise } from "../components/ui/text/silk-rise";
import { FocusPull } from "../components/ui/text/focus-pull";
import { WeightWave } from "../components/ui/text/weight-wave";
import { DriftGallery } from "../components/ui/sections/drift-gallery";
import { GlideText } from "../components/ui/text/glide-text";
import { ZoomPortal } from "../components/ui/sections/zoom-portal";
import { LiquidRipple } from "../components/ui/text/liquid-ripple";
import { WordMorph } from "../components/ui/text/word-morph";
import { ImagePeek } from "../components/ui/text/image-peek";
import { IrisFlood } from "../components/ui/buttons/iris-flood";
import { ElasticHold } from "../components/ui/buttons/elastic-hold";

export interface PropDoc {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
}

export type AnimationEngine = "Motion" | "GSAP" | "CSS";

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
      <NavbarShrink
        brand="Glyder UI"
        links={[
          { label: "Docs", href: "/docs" },
          { label: "Pricing", href: "/pricing" },
          { label: "Blog", href: "/blog" },
        ]}
      />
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
        type: "NavLinkItem[]",
        defaultValue: '[{ label: "Docs", href: "/docs" }, ...]',
        description: "Array of link objects with { label, href }.",
      },
      {
        name: "ctaLabel",
        type: "string",
        defaultValue: '"Get started"',
        description: "Label for the compact action pill on the right.",
      },
      {
        name: "ctaHref",
        type: "string",
        defaultValue: '"/signup"',
        description: "Link target for the action pill.",
      },
    ],
    view: (
      <div className="h-72 w-full overflow-y-auto overscroll-contain rounded-xl border border-zinc-200 bg-zinc-50 px-3 dark:border-zinc-800 dark:bg-zinc-900/60">
        <NavbarShrink />
        <p className="h-[460px] pt-16 text-center text-sm text-zinc-500 dark:text-zinc-400">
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
  return (
    <NavbarHighlight
      links={[
        { label: "Home", href: "/" },
        { label: "Work", href: "/work" },
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
      ]}
    />
  );
}`,
    props: [
      {
        name: "links",
        type: "HighlightNavLink[]",
        defaultValue: '[{ label: "Home", href: "/" }, ...]',
        description: "Array of link objects with { label, href } inside the pill bar.",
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
    dependencies: ["motion", "@phosphor-icons/react"],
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
    dependencies: ["motion", "@phosphor-icons/react"],
    usage: `import { BentoGlowGrid } from "@/components/ui/cards/bento-glow-grid";
import { Stack, Sparkle } from "@phosphor-icons/react";

export function Features() {
  return (
    <BentoGlowGrid
      items={[
        { id: "a", title: "Composable", description: "Standard Tailwind classes.", badge: "UI", icon: Stack, spanClassName: "sm:col-span-2" },
        { id: "b", title: "Animated", description: "Spring-driven hover states.", badge: "Motion", icon: Sparkle },
      ]}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "BentoGlowItem[]",
        defaultValue: "3 built-in items",
        description: "Array of tiles with { id, title, description, badge?, icon, spanClassName? }.",
      },
    ],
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
    dependencies: ["motion", "@phosphor-icons/react"],
    usage: `import { FloatingDock } from "@/components/ui/navbar/floating-dock";
import { House, Compass, EnvelopeSimple } from "@phosphor-icons/react";

export function DockBar() {
  return (
    <FloatingDock
      items={[
        { label: "Home", href: "/", icon: House },
        { label: "Explore", href: "/explore", icon: Compass },
        { label: "Contact", href: "/contact", icon: EnvelopeSimple },
      ]}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "DockItem[]",
        defaultValue: "5 built-in items",
        description: "Array of dock links with { label, href, icon }.",
      },
      {
        name: "ariaLabel",
        type: "string",
        defaultValue: '"Floating dock navigation"',
        description: "Accessible label for the dock <nav> landmark.",
      },
    ],
    view: <FloatingDock />,
  },
  {
    slug: "liquid-button",
    name: "Liquid button",
    category: "buttons",
    description:
      "An organic liquid-ink button using SVG turbulence displacement, spring-driven cursor fill, click ripple recoil, and an inverted text clip mask.",
    engine: "CSS",
    motion: false,
    dependencies: [],
    usage: `import { LiquidButton } from "@/components/ui/buttons/liquid-button";

export function Demo() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <LiquidButton>Get started</LiquidButton>
      <LiquidButton variant="accent">Explore Glyder</LiquidButton>
    </div>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"default" | "accent" | "dark" | "destructive"',
        defaultValue: '"default"',
        description: "Preset color scheme adapting cleanly to light and dark modes.",
      },
      {
        name: "size",
        type: '"sm" | "default" | "lg"',
        defaultValue: '"default"',
        description: "Controls button height, horizontal padding, and font size.",
      },
      {
        name: "fillColor",
        type: "string",
        description: "Optional custom CSS color for the liquid ink blob.",
      },
      {
        name: "textColor",
        type: "string",
        description: "Optional custom CSS color for the resting label.",
      },
      {
        name: "activeTextColor",
        type: "string",
        description: "Optional custom CSS color for the inverted label inside the blob.",
      },
      {
        name: "borderColor",
        type: "string",
        description: "Optional custom CSS color for the button border.",
      },
      {
        name: "noiseFrequency",
        type: "string",
        defaultValue: '"0.032 0.072"',
        description: "SVG feTurbulence baseFrequency controlling the organic edge roughness.",
      },
    ],
    view: (
      <div className="flex flex-wrap items-center justify-center gap-3">
        <LiquidButton>Get started</LiquidButton>
        <LiquidButton variant="accent">Hover & click</LiquidButton>
      </div>
    ),
  },
  {
    slug: "corner-button",
    name: "Corner button",
    category: "buttons",
    description:
      "A playful blueprint-inspired button that draws dashed corner guides and anchor dots around itself on hover or focus.",
    engine: "CSS",
    motion: false,
    dependencies: [],
    usage: `import { CornerButton } from "@/components/ui/buttons/corner-button";

export function Demo() {
  return <CornerButton>Start designing</CornerButton>;
}`,
    props: [
      {
        name: "children",
        type: "React.ReactNode",
        defaultValue: '"Start designing"',
        description: "Button label.",
      },
      {
        name: "icon",
        type: "React.ReactNode",
        description: "Optional custom icon rendered to the right of the label.",
      },
      {
        name: "showIcon",
        type: "boolean",
        defaultValue: "true",
        description: "Shows or hides the default pencil icon.",
      },
      {
        name: "accentColor",
        type: "string",
        defaultValue: '"#2b3bd6"',
        description: "Background accent color and subtle corner glow tint.",
      },
      {
        name: "wrapperClassName",
        type: "string",
        description: "Extra classes applied to the outer guide wrapper.",
      },
    ],
    view: <CornerButton>Start designing</CornerButton>,
  },
  {
    slug: "liquid-metal-button",
    name: "Liquid Metal",
    category: "buttons",
    description:
      "A chrome-rimmed pill button powered by a WebGL liquid metal shader wrapping a crisp black/white inner surface.",
    engine: "CSS",
    motion: false,
    dependencies: ["@paper-design/shaders-react"],
    usage: `import { LiquidMetalButton } from "@/components/ui/buttons/liquid-metal-button";

export function Demo() {
  return <LiquidMetalButton>Get access</LiquidMetalButton>;
}`,
    props: [
      {
        name: "children",
        type: "React.ReactNode",
        description: "Button label.",
      },
      {
        name: "icon",
        type: "React.ReactNode",
        description: "Optional icon rendered inside a circular slot on the left.",
      },
      {
        name: "borderWidth",
        type: "number",
        defaultValue: "4",
        description: "Thickness of the animated liquid metal rim in pixels.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        description: "Controls button padding and typography scale.",
      },
      {
        name: "metalConfig",
        type: "Omit<LiquidMetalProps, 'className' | 'style'>",
        description: "Optional shader settings (colorBack, colorTint, speed, repetition, distortion, scale).",
      },
    ],
    view: <LiquidMetalButton>Get access</LiquidMetalButton>,
  },
  {
    slug: "creepy-button",
    name: "Creepy button",
    category: "buttons",
    description:
      "A mischievous hinged button cover that swings open on hover or focus to reveal blinking eyes that track your cursor.",
    engine: "Motion",
    motion: true,
    dependencies: ["motion"],
    usage: `import { CreepyButton } from "@/components/ui/buttons/creepy-button";

export function Demo() {
  return <CreepyButton>Hover me</CreepyButton>;
}`,
    props: [
      {
        name: "children",
        type: "React.ReactNode",
        description: "Label displayed on the hinged button cover.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes for the outer button container.",
      },
      {
        name: "coverClassName",
        type: "string",
        description: "Extra classes for the swinging front cover.",
      },
    ],
    view: <CreepyButton>Hover me</CreepyButton>,
  },
  {
    slug: "notch-bar",
    name: "Recessed notch",
    category: "navbar",
    description:
      "A 3-slice curved notch navigation bar with hairline SVG rails, centered brand mark, mobile menu drawer, and built-in theme trigger.",
    engine: "Motion",
    motion: true,
    dependencies: ["motion", "@phosphor-icons/react"],
    usage: `import { NotchBar } from "@/components/ui/navbar/notch-bar";

export function Header() {
  return <NotchBar fixed ctaLabel="Sign up" ctaHref="/signup" />;
}`,
    props: [
      {
        name: "logo",
        type: "React.ReactNode",
        description: "Optional custom brand mark rendered in the center notch.",
      },
      {
        name: "leftLinks",
        type: "NotchNavItem[]",
        defaultValue: "3 built-in links",
        description: "Links placed left of the center logo.",
      },
      {
        name: "rightLinks",
        type: "NotchNavItem[]",
        defaultValue: "2 built-in links",
        description: "Links placed right of the center logo.",
      },
      {
        name: "fixed",
        type: "boolean",
        defaultValue: "false",
        description: "Pins the bar to the top of the viewport when enabled.",
      },
      {
        name: "isDark",
        type: "boolean",
        description: "Optional controlled dark state for the built-in theme button.",
      },
      {
        name: "onThemeToggle",
        type: "() => void",
        description: "Optional callback fired when the theme toggle is clicked.",
      },
    ],
    view: (
      <div className="w-full overflow-hidden rounded-xl border border-zinc-200 bg-white pb-16 dark:border-zinc-800 dark:bg-zinc-950">
        <NotchBar />
      </div>
    ),
  },
  {
    slug: "mega-nav",
    name: "Cascade mega nav",
    category: "navbar",
    description:
      "An accessible mega-menu navigation bar with hover/click dropdown panels, keyboard Escape support, and an animated mobile accordion drawer.",
    engine: "CSS",
    motion: false,
    dependencies: ["@phosphor-icons/react"],
    usage: `import { MegaNav } from "@/components/ui/navbar/mega-nav";

export function Header() {
  return <MegaNav brandName="Acme" ctaLabel="Get Started" />;
}`,
    props: [
      {
        name: "brandName",
        type: "string",
        defaultValue: '"Acme"',
        description: "Brand text rendered beside the logo mark.",
      },
      {
        name: "features",
        type: "MegaNavItem[]",
        defaultValue: "6 built-in items",
        description: "Two-column feature links inside the Features panel.",
      },
      {
        name: "useCases",
        type: "MegaNavItem[]",
        defaultValue: "3 built-in items",
        description: "Audience items inside the Use Cases panel.",
      },
      {
        name: "resourceGroups",
        type: "MegaNavResourceGroup[]",
        defaultValue: "2 link groups",
        description: "Grouped resource links inside the Resources panel.",
      },
      {
        name: "ctaLabel",
        type: "string",
        defaultValue: '"Get Started"',
        description: "Label for the primary action button.",
      },
    ],
    view: (
      <div className="min-h-[260px] w-full">
        <MegaNav brandName="Glyder" />
      </div>
    ),
  },
  {
    slug: "morph-sidebar",
    name: "Morph sidebar",
    category: "navbar",
    description:
      "A collapsible workspace rail that expands smoothly on hover or keyboard focus on desktop and opens a full drawer on mobile.",
    engine: "Motion",
    motion: true,
    dependencies: ["motion", "@phosphor-icons/react"],
    usage: `import { MorphSidebarDemo } from "@/components/ui/navbar/morph-sidebar";

export function Workspace() {
  return <MorphSidebarDemo brandName="Glyder Studio" userName="Alex Morgan" userInitials="AM" />;
}`,
    props: [
      {
        name: "brandName",
        type: "string",
        defaultValue: '"Glyder Studio"',
        description: "Workspace title shown when the sidebar expands.",
      },
      {
        name: "userName",
        type: "string",
        defaultValue: '"Alex Morgan"',
        description: "Display name for the bottom profile link.",
      },
      {
        name: "userInitials",
        type: "string",
        defaultValue: '"AM"',
        description: "Initials rendered inside the monochrome avatar badge.",
      },
      {
        name: "links",
        type: "RailLinkItem[]",
        defaultValue: "4 built-in links",
        description: "Navigation items with { label, href, icon }.",
      },
    ],
    view: <MorphSidebarDemo />,
  },
  {
    slug: "layered-tabs",
    name: "Layered tabs",
    category: "navbar",
    description:
      "Stacked perspective tabs with a sliding pill indicator that fans layers on hover and lifts the selected panel to the front.",
    engine: "Motion",
    motion: true,
    dependencies: ["motion"],
    usage: `import { LayeredTabs } from "@/components/ui/navbar/layered-tabs";

export function Demo() {
  return (
    <LayeredTabs
      tabs={[
        { title: "Product", value: "product", content: <div className="p-6">Product panel</div> },
        { title: "Services", value: "services", content: <div className="p-6">Services panel</div> },
      ]}
    />
  );
}`,
    props: [
      {
        name: "tabs",
        type: "LayeredTabItem[]",
        description: "Array of tab items with { title, value, content }.",
      },
      {
        name: "containerClassName",
        type: "string",
        description: "Extra classes for the tablist container.",
      },
      {
        name: "activeTabClassName",
        type: "string",
        description: "Extra classes for the sliding active pill.",
      },
      {
        name: "contentClassName",
        type: "string",
        description: "Extra classes for the stacked panel viewport.",
      },
    ],
    view: <LayeredTabsDemo />,
  },
  {
    slug: "shutter-nav",
    name: "Shutter Nav",
    category: "navbar",
    description:
      "A zero-dependency color-inverting navbar with staggered 5-strip shutter links, a folding monogram on scroll, hide-on-scroll behavior, and a top progress bar.",
    engine: "CSS",
    motion: false,
    dependencies: [],
    usage: `import { ShutterNav } from "@/components/ui/navbar/shutter-nav";

export function Header() {
  return (
    <ShutterNav
      firstInitial="G"
      firstRest="LYDER "
      secondInitial="S"
      secondRest="TUDIO"
      links={[
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
      ]}
    />
  );
}`,
    props: [
      {
        name: "firstInitial",
        type: "string",
        defaultValue: '"G"',
        description: "First letter retained when the wordmark folds on scroll.",
      },
      {
        name: "firstRest",
        type: "string",
        defaultValue: '"LYDER "',
        description: "Remaining characters of the first word that collapse smoothly.",
      },
      {
        name: "secondInitial",
        type: "string",
        defaultValue: '"S"',
        description: "Second letter retained when the wordmark folds.",
      },
      {
        name: "secondRest",
        type: "string",
        defaultValue: '"TUDIO"',
        description: "Remaining characters of the second word that collapse smoothly.",
      },
      {
        name: "links",
        type: "ShutterNavLink[]",
        defaultValue: "3 built-in links",
        description: "Array of navigation links with { label, href }.",
      },
      {
        name: "scoped",
        type: "boolean",
        defaultValue: "false",
        description: "Runs inside an internal scroll container for contained previews.",
      },
    ],
    view: <ShutterNav scoped />,
  },
  {
    slug: "orbit-island",
    name: "Orbit Island",
    category: "navbar",
    description:
      "A floating dynamic-island capsule powered by GSAP that smoothly expands from a compact status pill into a staggered navigation hub.",
    engine: "GSAP",
    motion: false,
    dependencies: ["gsap", "@gsap/react", "@phosphor-icons/react"],
    usage: `import { OrbitIsland } from "@/components/ui/navbar/orbit-island";

export function Header() {
  return <OrbitIsland brand="Glyder" statusLabel="Available" ctaLabel="Book call" />;
}`,
    props: [
      {
        name: "brand",
        type: "string",
        defaultValue: '"Glyder"',
        description: "Brand name displayed inside the capsule.",
      },
      {
        name: "statusLabel",
        type: "string",
        defaultValue: '"Available"',
        description: "Compact status badge shown while the island is collapsed.",
      },
      {
        name: "links",
        type: "OrbitNavLink[]",
        defaultValue: "4 built-in links",
        description: "Navigation links revealed when the island expands.",
      },
      {
        name: "ctaLabel",
        type: "string",
        defaultValue: '"Book call"',
        description: "Label for the primary action pill.",
      },
      {
        name: "ctaHref",
        type: "string",
        defaultValue: '"#book"',
        description: "Link target for the primary action pill.",
      },
    ],
    view: <OrbitIsland />,
  },
  {
    slug: "command-bar-nav",
    name: "Command Bar",
    category: "navbar",
    description:
      "A sleek hairline navigation bar with a GSAP-animated sliding underline and a staggered quick-jump command palette.",
    engine: "GSAP",
    motion: false,
    dependencies: ["gsap", "@gsap/react", "@phosphor-icons/react"],
    usage: `import { CommandBarNav } from "@/components/ui/navbar/command-bar-nav";

export function Header() {
  return <CommandBarNav brand="Atelier" ctaLabel="Start free" />;
}`,
    props: [
      {
        name: "brand",
        type: "string",
        defaultValue: '"Atelier"',
        description: "Brand label displayed beside the geometric mark.",
      },
      {
        name: "links",
        type: "CommandNavLink[]",
        defaultValue: "4 built-in links",
        description: "Centered navigation items with sliding bottom underline.",
      },
      {
        name: "quickActions",
        type: "{ label: string; category: string; href: string }[]",
        defaultValue: "4 built-in actions",
        description: "Searchable items inside the quick-jump command popover.",
      },
      {
        name: "ctaLabel",
        type: "string",
        defaultValue: '"Start free"',
        description: "Label for the right-hand primary action pill.",
      },
    ],
    view: (
      <div className="min-h-[180px] w-full">
        <CommandBarNav />
      </div>
    ),
  },
  {
    slug: "aurora-glide",
    name: "Aurora Glide",
    category: "navbar",
    description:
      "A frosted glass navigation pill with an elastic stretching GSAP indicator, dual-line kinetic link roll, cursor-tracking spotlight glow, and magnetic CTA.",
    engine: "GSAP",
    motion: false,
    dependencies: ["gsap", "@gsap/react"],
    usage: `import { AuroraGlide } from "@/components/ui/navbar/aurora-glide";

export function Header() {
  return <AuroraGlide brand="Aurora" ctaLabel="Get started" />;
}`,
    props: [
      {
        name: "brand",
        type: "string",
        defaultValue: '"Aurora"',
        description: "Brand text rendered beside the conic emblem.",
      },
      {
        name: "links",
        type: "AuroraLink[]",
        defaultValue: "4 built-in links",
        description: "Array of navigation links with { label, href }.",
      },
      {
        name: "ctaLabel",
        type: "string",
        defaultValue: '"Get started"',
        description: "Label for the magnetic cobalt action pill.",
      },
      {
        name: "ctaHref",
        type: "string",
        defaultValue: '"#start"',
        description: "Link target for the primary action pill.",
      },
    ],
    view: <AuroraGlide />,
  },
  {
    slug: "eclipse-reveal",
    name: "Eclipse Reveal",
    category: "navbar",
    description:
      "A dramatic expandable menu bar driven by a reversible GSAP timeline with masked headline reveals, morphing toggle lines, and a clip-path art preview pane.",
    engine: "GSAP",
    motion: false,
    dependencies: ["gsap", "@gsap/react"],
    usage: `import { EclipseReveal } from "@/components/ui/navbar/eclipse-reveal";

export function Header() {
  return <EclipseReveal brand="Maison" />;
}`,
    props: [
      {
        name: "brand",
        type: "string",
        defaultValue: '"Maison"',
        description: "Brand wordmark shown on the left side of the bar.",
      },
      {
        name: "links",
        type: "EclipseLink[]",
        defaultValue: "4 built-in links",
        description: "Menu items with { label, href, note, art } where art is any CSS background.",
      },
    ],
    view: <EclipseReveal />,
  },
  {
    slug: "silk-string",
    name: "Silk String",
    category: "navbar",
    description:
      "Each navigation link rests on a delicate SVG string that bends smoothly toward the cursor and snaps back with GSAP elastic physics.",
    engine: "GSAP",
    motion: false,
    dependencies: ["gsap"],
    usage: `import { SilkString } from "@/components/ui/navbar/silk-string";

export function Header() {
  return <SilkString brand="Silk" links={["Work", "Services", "About", "Contact"]} />;
}`,
    props: [
      {
        name: "brand",
        type: "string",
        defaultValue: '"Silk"',
        description: "Brand text rendered on the left side of the bar.",
      },
      {
        name: "links",
        type: "string[]",
        defaultValue: '["Work", "Services", "About", "Contact"]',
        description: "Navigation labels rendered above elastic SVG strings.",
      },
    ],
    view: <SilkString />,
  },
  {
    slug: "volt-wave",
    name: "Volt Wave",
    category: "navbar",
    description:
      "High-contrast editorial navigation bar where individual letters roll upward in a staggered GSAP wave on hover or keyboard focus.",
    engine: "GSAP",
    motion: false,
    dependencies: ["gsap"],
    usage: `import { VoltWave } from "@/components/ui/navbar/volt-wave";

export function Header() {
  return <VoltWave brand="VOLT" links={["Shop", "Drops", "Lookbook", "Cart"]} />;
}`,
    props: [
      {
        name: "brand",
        type: "string",
        defaultValue: '"VOLT"',
        description: "Bold italic display wordmark.",
      },
      {
        name: "links",
        type: "string[]",
        defaultValue: '["Shop", "Drops", "Lookbook", "Cart"]',
        description: "Navigation labels split into animated rolling letters.",
      },
    ],
    view: <VoltWave />,
  },
  {
    slug: "focus-frame",
    name: "Focus Frame",
    category: "navbar",
    description:
      "A camera viewfinder frame that glides smoothly to the hovered or focused link via GSAP while softening inactive links with blur.",
    engine: "GSAP",
    motion: false,
    dependencies: ["gsap"],
    usage: `import { FocusFrame } from "@/components/ui/navbar/focus-frame";

export function Header() {
  return <FocusFrame brand="Aperture" links={["Index", "Gallery", "Archive", "Info"]} />;
}`,
    props: [
      {
        name: "brand",
        type: "string",
        defaultValue: '"Aperture"',
        description: "Brand label displayed on the left side.",
      },
      {
        name: "links",
        type: "string[]",
        defaultValue: '["Index", "Gallery", "Archive", "Info"]',
        description: "Navigation links framed by animated corner reticles.",
      },
    ],
    view: <FocusFrame />,
  },
  {
    slug: "silk-rise",
    name: "SilkRise",
    category: "text",
    description:
      "Uses GSAP SplitText line masking so each word glides upward with a gentle tilt when scrolled into view.",
    engine: "GSAP",
    motion: false,
    dependencies: ["gsap", "@gsap/react"],
    usage: `import { SilkRise } from "@/components/ui/text/silk-rise";

export function HeroText() {
  return <SilkRise text="Words rise softly through masked lines." />;
}`,
    props: [
      {
        name: "text",
        type: "string",
        description: "Copy split into masked lines and animated word by word.",
      },
      {
        name: "className",
        type: "string",
        description: "Optional extra Tailwind classes for sizing or color.",
      },
    ],
    view: <SilkRise text="Words rise softly through masked lines." className="text-center" />,
  },
  {
    slug: "focus-pull",
    name: "Focus Pull",
    category: "text",
    description:
      "Characters pull from soft blur and scale into crisp focus in a randomized stagger using GSAP SplitText.",
    engine: "GSAP",
    motion: false,
    dependencies: ["gsap", "@gsap/react"],
    usage: `import { FocusPull } from "@/components/ui/text/focus-pull";

export function Headline() {
  return <FocusPull text="Clarity comes into focus" />;
}`,
    props: [
      {
        name: "text",
        type: "string",
        description: "Headline split into characters for the lens-focus reveal.",
      },
      {
        name: "className",
        type: "string",
        description: "Optional extra Tailwind classes for sizing or color.",
      },
    ],
    view: <FocusPull text="Clarity comes into focus" className="text-center" />,
  },
  {
    slug: "weight-wave",
    name: "Weight Wave",
    category: "text",
    description:
      "Interactive variable-font headline where nearby characters swell in weight and lift smoothly toward the pointer via GSAP.",
    engine: "GSAP",
    motion: false,
    dependencies: ["gsap", "@gsap/react"],
    usage: `import { WeightWave } from "@/components/ui/text/weight-wave";

export function Banner() {
  return <WeightWave text="Hover across me" />;
}`,
    props: [
      {
        name: "text",
        type: "string",
        description: "Phrase rendered as pointer-reactive variable-weight letters.",
      },
      {
        name: "className",
        type: "string",
        description: "Optional extra Tailwind classes for sizing or color.",
      },
    ],
    view: <WeightWave text="Hover across me" className="text-center" />,
  },
  {
    slug: "drift-gallery",
    name: "Drift Gallery",
    category: "sections",
    description:
      "A horizontal scroll gallery powered by GSAP ScrollTrigger where scrolling down glides 3D-tilting cards sideways with a synced progress bar.",
    engine: "GSAP",
    motion: false,
    dependencies: ["gsap", "@gsap/react"],
    usage: `import { DriftGallery } from "@/components/ui/sections/drift-gallery";

export function Showcase() {
  return <DriftGallery />;
}`,
    props: [
      {
        name: "items",
        type: "DriftItem[]",
        defaultValue: "5 built-in items",
        description: "Gallery cards with { title, note, href, art } where art is any CSS background.",
      },
      {
        name: "scoped",
        type: "boolean",
        defaultValue: "false",
        description: "Runs inside an internal scroll box for contained previews.",
      },
    ],
    view: <DriftGallery scoped />,
  },
  {
    slug: "glide-text",
    name: "Glide text",
    category: "text",
    description:
      "Vertical scrolling drives an oversized headline horizontally with GSAP containerAnimation as each word glides, un-skews, and sharpens into place.",
    engine: "GSAP",
    motion: false,
    dependencies: ["gsap", "@gsap/react"],
    usage: `import { GlideText } from "@/components/ui/text/glide-text";

export function Section() {
  return <GlideText text="Design that moves with you, one word at a time" />;
}`,
    props: [
      {
        name: "text",
        type: "string",
        defaultValue: '"Design that moves with you, one word at a time"',
        description: "Oversized sentence carried sideways as you scroll down.",
      },
      {
        name: "className",
        type: "string",
        description: "Optional extra Tailwind classes for sizing or color.",
      },
      {
        name: "scoped",
        type: "boolean",
        defaultValue: "false",
        description: "Runs inside an internal scroll box for contained previews.",
      },
    ],
    view: <GlideText scoped />,
  },
  {
    slug: "zoom-portal",
    name: "Zoom Portal",
    category: "sections",
    description:
      "Scroll directly through the middle letter of a masked SVG headline using exponential GSAP ScrollTrigger zoom to reveal the next section.",
    engine: "GSAP",
    motion: false,
    dependencies: ["gsap", "@gsap/react"],
    usage: `import { ZoomPortal } from "@/components/ui/sections/zoom-portal";

export function Hero() {
  return (
    <ZoomPortal word="ENTER">
      <p>Welcome inside.</p>
    </ZoomPortal>
  );
}`,
    props: [
      {
        name: "word",
        type: "string",
        defaultValue: '"ENTER"',
        description: "Uppercase word whose center letter forms the zoom portal (e.g. T or I).",
      },
      {
        name: "children",
        type: "React.ReactNode",
        description: "Content revealed inside the gradient backdrop behind the mask.",
      },
      {
        name: "scoped",
        type: "boolean",
        defaultValue: "false",
        description: "Runs inside an internal scroll container for contained previews.",
      },
    ],
    view: <ZoomPortal scoped />,
  },
  {
    slug: "liquid-ripple",
    name: "Liquid Ripple",
    category: "text",
    description:
      "Interactive SVG turbulence displacement text that ripples like water based on cursor velocity and settles cleanly to crisp glyphs.",
    engine: "GSAP",
    motion: false,
    dependencies: ["gsap", "@gsap/react"],
    usage: `import { LiquidRipple } from "@/components/ui/text/liquid-ripple";

export function Title() {
  return <LiquidRipple text="Liquid" />;
}`,
    props: [
      {
        name: "text",
        type: "string",
        defaultValue: '"Liquid"',
        description: "Display word perturbed by the animated SVG displacement filter.",
      },
    ],
    view: <LiquidRipple text="Liquid" />,
  },
  {
    slug: "word-morph",
    name: "Word Morph",
    category: "text",
    description:
      "Seamless looping word transitions where each term melts into the next through a gooey SVG blur and alpha threshold filter. Hover to pause.",
    engine: "GSAP",
    motion: false,
    dependencies: ["gsap", "@gsap/react"],
    usage: `import { WordMorph } from "@/components/ui/text/word-morph";

export function Headline() {
  return <WordMorph words={["Design", "Motion", "Craft", "Glyder"]} />;
}`,
    props: [
      {
        name: "words",
        type: "string[]",
        defaultValue: '["Design", "Motion", "Craft", "Glyder"]',
        description: "Ordered list of words morphed continuously in a loop.",
      },
    ],
    view: <WordMorph />,
  },
  {
    slug: "image-peek",
    name: "Image Peek",
    category: "text",
    description:
      "Inline editorial typography where hovering, clicking, or focusing highlighted words reveals a spring-tracked preview card that leans into pointer velocity.",
    engine: "Motion",
    motion: true,
    dependencies: ["motion"],
    usage: `import { ImagePeek } from "@/components/ui/text/image-peek";

export function Statement() {
  return (
    <ImagePeek
      parts={[
        { text: "We design" },
        { text: "brands", art: "linear-gradient(135deg,#2b3bd6,#aab4ff)" },
        { text: "and craft" },
        { text: "motion", art: "linear-gradient(135deg,#3ecf8e,#0b3b34)" },
      ]}
    />
  );
}`,
    props: [
      {
        name: "parts",
        type: "PeekPart[]",
        defaultValue: "7 built-in parts",
        description: "Sentence segments with { text, image?, art? }. Segments with image or art become interactive.",
      },
    ],
    view: <ImagePeek />,
  },
  {
    slug: "iris-flood",
    name: "Iris Flood",
    category: "buttons",
    description:
      "A cursor-origin circular flood fill button powered by GSAP with synchronized SVG clip text inversion, kinetic arrow roll, specular sheen, and elastic magnetic pull.",
    engine: "GSAP",
    motion: false,
    dependencies: ["gsap", "@gsap/react"],
    usage: `import { IrisFlood } from "@/components/ui/buttons/iris-flood";

export function Demo() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <IrisFlood>Explore work</IrisFlood>
      <IrisFlood variant="accent">Start project</IrisFlood>
      <IrisFlood variant="dark">Launch studio</IrisFlood>
    </div>
  );
}`,
    props: [
      {
        name: "children",
        type: "React.ReactNode",
        defaultValue: '"Explore work"',
        description: "Button label content.",
      },
      {
        name: "variant",
        type: '"default" | "accent" | "dark"',
        defaultValue: '"default"',
        description: "Preset color scheme adapting cleanly to light and dark modes.",
      },
      {
        name: "size",
        type: '"sm" | "default" | "lg"',
        defaultValue: '"default"',
        description: "Controls button height, padding, and typography scale.",
      },
      {
        name: "showArrow",
        type: "boolean",
        defaultValue: "true",
        description: "Shows or hides the kinetic sliding arrow icon.",
      },
      {
        name: "magnetic",
        type: "number",
        defaultValue: "0.22",
        description: "Pointer magnetic pull multiplier (set 0 to disable).",
      },
    ],
    view: (
      <div className="flex flex-wrap items-center justify-center gap-3">
        <IrisFlood>Explore work</IrisFlood>
        <IrisFlood variant="accent">Start project</IrisFlood>
        <IrisFlood variant="dark">Launch studio</IrisFlood>
      </div>
    ),
  },
  {
    slug: "elastic-hold",
    name: "Elastic Hold",
    category: "buttons",
    description:
      "A tactile press-and-hold confirmation button choreographed with GSAP featuring an elastic progress sweep, clipped inverted label & ring, radial spark burst, and drawn checkmark.",
    engine: "GSAP",
    motion: false,
    dependencies: ["gsap", "@gsap/react"],
    usage: `import { ElasticHold } from "@/components/ui/buttons/elastic-hold";

export function Demo() {
  return (
    <ElasticHold
      label="Hold to confirm"
      confirmedLabel="Confirmed"
      variant="accent"
      onConfirm={() => console.log("Action confirmed")}
    />
  );
}`,
    props: [
      {
        name: "label",
        type: "string",
        defaultValue: '"Hold to confirm"',
        description: "Prompt label displayed in the idle and holding states.",
      },
      {
        name: "confirmedLabel",
        type: "string",
        defaultValue: '"Confirmed"',
        description: "Label revealed alongside the animated checkmark on completion.",
      },
      {
        name: "duration",
        type: "number",
        defaultValue: "1200",
        description: "Milliseconds the button must be held to trigger confirmation.",
      },
      {
        name: "resetDelay",
        type: "number",
        defaultValue: "1800",
        description: "Milliseconds before smoothly resetting back to idle.",
      },
      {
        name: "variant",
        type: '"default" | "accent" | "destructive"',
        defaultValue: '"default"',
        description: "Preset visual scheme for standard, accent, or destructive actions.",
      },
      {
        name: "onConfirm",
        type: "() => void",
        description: "Callback invoked once the hold reaches 100%.",
      },
    ],
    view: (
      <div className="flex flex-wrap items-center justify-center gap-3">
        <ElasticHold />
        <ElasticHold variant="accent" label="Hold to launch" confirmedLabel="Launched" />
      </div>
    ),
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
