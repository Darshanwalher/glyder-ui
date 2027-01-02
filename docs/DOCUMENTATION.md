# Glyder UI — Project Documentation

Glyder UI is an animated React component library built with Next.js (App Router), TypeScript, Tailwind CSS v4, Motion, and GSAP. Visitors can browse components, preview them live across breakpoints, inspect syntax-highlighted source code, copy snippets, or install components directly into any project via the `shadcn` CLI.

---

## 1. Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, static/SSG generation) |
| UI Runtime | React 19 + TypeScript 5 |
| Styling | Tailwind CSS v4 (`@tailwindcss/postcss`) |
| Animation | Motion (`motion/react`), GSAP (`gsap` + `@gsap/react`, `ScrollTrigger`, `SplitText`), CSS |
| Icons | `@phosphor-icons/react` (SSR entry for Server Components) |
| Shaders | `@paper-design/shaders-react` (used by `liquid-metal-button`) |
| Code Viewers | Monaco Editor (`@monaco-editor/react`) for component source; Shiki (`shiki`) for Usage/CSS blocks |
| Distribution | `shadcn` registry (`registry.json` → `public/r/*.json`) |
| Fonts | `Bricolage_Grotesque` (UI) & `JetBrains_Mono` (code & package names) |

> **Note:** Lenis smooth scrolling was intentionally removed. Glyder UI uses native scrolling and respects `prefers-reduced-motion` everywhere.

---

## 2. Project Structure

```text
app/
  globals.css                          # Theme tokens (--ink, --paper, derived variables) & Shiki styles
  layout.tsx                           # Fonts, theme init script, skip link, <Providers>
  page.tsx                             # Home page (hero, live demo, featured bento, category index)
  components/
    layout.tsx                         # Shared DocsShell (header, 260px sidebar, mobile drawer, footer)
    page.tsx                           # /components — full gallery with sticky filter bar
    [category]/page.tsx                # /components/[category] — category gallery
    [category]/[slug]/page.tsx         # /components/[category]/[slug] — detail workbench

components/
  brand-mark.tsx                       # Logo mark
  code-block.tsx                       # Server-rendered Shiki syntax-highlighted block
  component-workbench.tsx              # Preview/Code tabs, width resize, backdrop toggle, replay, fullscreen
  copy-button.tsx                      # Clipboard copy trigger with feedback state
  docs-shell.tsx                       # Responsive sidebar + mobile slide-over drawer
  docs-sidebar.tsx                     # Filterable, collapsible sidebar with GSAP sliding indicator
  gallery.tsx                          # 1/2/3 column responsive grid with sticky category chips
  home-demo.tsx                        # Interactive hero preview stage (Tilt, Magnetic, Highlight, Reveal)
  home-hero-enter.tsx                  # Subtle GSAP hero mount stagger
  install-tabs.tsx                     # Merged Installation + Dependencies block (CLI / Manual tabs)
  lazy-preview.tsx                     # IntersectionObserver mount/unmount wrapper for gallery cards
  monaco-code-viewer.tsx               # Read-only Monaco Editor synced with light/dark theme
  on-this-page.tsx                     # Scroll-spy TOC using IntersectionObserver
  providers.tsx                        # Theme state + <MotionConfig reducedMotion="user">
  search-command.tsx                   # Centered Ctrl K / ⌘K search dialog with focus trap
  site-footer.tsx                      # Shared footer
  site-header.tsx                      # 56px sticky header with centered search & theme toggle
  theme-toggle.tsx                     # Light/dark switcher (persisted in localStorage)
  use-focus-trap.ts                    # Focus trap + restoration hook for dialogs and drawers
  ui/<category>/<slug>.tsx             # Standalone installable components (43 total)

lib/
  components.tsx                       # Single source of truth for component metadata & live previews
  site.ts                              # SITE_URL helper (NEXT_PUBLIC_SITE_URL || http://localhost:3000)

utils/
  cn.ts                                # Zero-dependency className joiner
  index.ts                             # Barrel export

scripts/
  sync-registry.mjs                    # Updates registry.json "homepage" before shadcn build

public/
  images/peek/                         # Local studio preview images for Image Peek
  r/*.json                             # Generated shadcn registry payloads (43 items)

registry.json                          # Static registry manifest with explicit target paths
```

---

## 3. Routes & Build Output

- `/` — Left-aligned hero with 2 CTAs, copyable install command, live demo stage, featured 4-card bento grid, category index with real counts, and closing CTA.
- `/components` — Complete searchable gallery (`1 / 2 / 3` columns) with sticky category chips and lazy-mounted previews.
- `/components/[category]` — Category gallery page generated via `generateStaticParams()`.
- `/components/[category]/[slug]` — Component detail page with compact header, `>= 520px` preview stage, Monaco **Code** tab, merged **Installation & Dependencies** block, optional **Required CSS**, **Usage**, **Props** table, scroll-spy **"On this page"** TOC, and **Previous / Next** links.

Last verified build: `npm run build` (`node scripts/sync-registry.mjs && shadcn build && next build`) passed with **41 registry items** and **51 static routes**, zero TypeScript errors.

---

## 4. Theme & Design Tokens

Defined in `app/globals.css`:

```css
:root {
  --ink: #0b0b14;
  --paper: #f7f7fb;
  --bg: var(--paper);
  --fg: var(--ink);
  --surface: var(--paper);
  --surface-subtle: color-mix(in srgb, var(--ink) 4%, var(--paper));
  --code-bg: var(--surface-subtle);
  --border: color-mix(in srgb, var(--ink) 10%, var(--paper));
  --border-strong: color-mix(in srgb, var(--ink) 24%, var(--paper));
  --fg-muted: color-mix(in srgb, var(--ink) 68%, var(--paper));
  --accent: var(--ink);
  --accent-fg: var(--paper);
  --accent-hover: color-mix(in srgb, var(--ink) 85%, var(--paper));
  --accent-soft: color-mix(in srgb, var(--ink) 6%, transparent);
  --accent-border: color-mix(in srgb, var(--ink) 28%, transparent);
  --shadow: rgb(0 0 0 / 0.14);
}

.dark {
  --ink: #f7f7fb;
  --paper: #000000;
  --shadow: rgb(0 0 0 / 0.5);
}
```

- **Accessibility:** Skip-to-content link, visible `:focus-visible` outlines, focus trap & restoration on the search dialog and mobile drawer, OS-aware shortcut label (`Ctrl K` on Windows/Linux, `⌘K` on macOS), and full `prefers-reduced-motion` handling across Motion, GSAP (`gsap.matchMedia()`), and CSS keyframes.
- **Performance:** `LazyPreview` mounts gallery card previews only when within `320px` of the viewport and unmounts them when scrolled away.

---

## 5. Complete Component Inventory (43 Components)

### Navbar (`15`)

| Slug | Title | Dependencies | Path |
| --- | --- | --- | --- |
| `navbar-shrink` | Shrinking pill | `motion` | `components/ui/navbar/navbar-shrink.tsx` |
| `navbar-highlight` | Sliding highlight | `motion` | `components/ui/navbar/navbar-highlight.tsx` |
| `floating-dock` | Floating dock | `motion`, `@phosphor-icons/react` | `components/ui/navbar/floating-dock.tsx` |
| `notch-bar` | Recessed notch | `motion`, `@phosphor-icons/react` | `components/ui/navbar/notch-bar.tsx` |
| `mega-nav` | Cascade mega nav | `@phosphor-icons/react` | `components/ui/navbar/mega-nav.tsx` |
| `morph-sidebar` | Morph sidebar | `motion`, `@phosphor-icons/react` | `components/ui/navbar/morph-sidebar.tsx` |
| `layered-tabs` | Layered tabs | `motion` | `components/ui/navbar/layered-tabs.tsx` |
| `shutter-nav` | Shutter Nav | none | `components/ui/navbar/shutter-nav.tsx` |
| `orbit-island` | Orbit Island | `gsap`, `@gsap/react`, `@phosphor-icons/react` | `components/ui/navbar/orbit-island.tsx` |
| `command-bar-nav` | Command Bar | `gsap`, `@gsap/react`, `@phosphor-icons/react` | `components/ui/navbar/command-bar-nav.tsx` |
| `aurora-glide` | Aurora Glide | `gsap`, `@gsap/react` | `components/ui/navbar/aurora-glide.tsx` |
| `eclipse-reveal` | Eclipse Reveal | `gsap`, `@gsap/react` | `components/ui/navbar/eclipse-reveal.tsx` |
| `silk-string` | Silk String | `gsap` | `components/ui/navbar/silk-string.tsx` |
| `volt-wave` | Volt Wave | `gsap` | `components/ui/navbar/volt-wave.tsx` |
| `focus-frame` | Focus Frame | `gsap` | `components/ui/navbar/focus-frame.tsx` |

### Footer (`2`)

| Slug | Title | Dependencies | Path |
| --- | --- | --- | --- |
| `footer-wordmark` | Rising wordmark | `motion` | `components/ui/footer/footer-wordmark.tsx` |
| `footer-curtain` | Curtain reveal | none | `components/ui/footer/footer-curtain.tsx` |

### Cards (`5`)

| Slug | Title | Dependencies | Path |
| --- | --- | --- | --- |
| `card-tilt` | Tilt card | `motion` | `components/ui/cards/card-tilt.tsx` |
| `card-stack` | Stacked deck | `motion` | `components/ui/cards/card-stack.tsx` |
| `spotlight-card` | Spotlight card | `motion` | `components/ui/cards/spotlight-card.tsx` |
| `cursor-reveal-list` | Cursor reveal list | `gsap`, `@gsap/react` | `components/ui/cards/cursor-reveal-list.tsx` |
| `bento-glow-grid` | Bento glow grid | `motion`, `@phosphor-icons/react` | `components/ui/cards/bento-glow-grid.tsx` |

### Buttons (`8`)

| Slug | Title | Dependencies | Path |
| --- | --- | --- | --- |
| `magnetic-button` | Magnetic button | `motion` | `components/ui/buttons/magnetic-button.tsx` |
| `shimmer-button` | Shimmer button | `motion`, `@phosphor-icons/react` | `components/ui/buttons/shimmer-button.tsx` |
| `liquid-button` | Liquid button | none | `components/ui/buttons/liquid-button.tsx` |
| `corner-button` | Corner button | none | `components/ui/buttons/corner-button.tsx` |
| `liquid-metal-button` | Liquid Metal | `@paper-design/shaders-react` | `components/ui/buttons/liquid-metal-button.tsx` |
| `creepy-button` | Creepy button | `motion` | `components/ui/buttons/creepy-button.tsx` |
| `iris-flood` | Iris Flood | `gsap`, `@gsap/react` | `components/ui/buttons/iris-flood.tsx` |
| `elastic-hold` | Elastic Hold | `gsap`, `@gsap/react` | `components/ui/buttons/elastic-hold.tsx` |

### Text (`9`)

| Slug | Title | Dependencies | Path |
| --- | --- | --- | --- |
| `scroll-text-reveal` | Scroll text reveal | `gsap`, `@gsap/react` | `components/ui/text/scroll-text-reveal.tsx` |
| `scramble-text` | Scramble text | none | `components/ui/text/scramble-text.tsx` |
| `silk-rise` | SilkRise | `gsap`, `@gsap/react` | `components/ui/text/silk-rise.tsx` |
| `focus-pull` | Focus Pull | `gsap`, `@gsap/react` | `components/ui/text/focus-pull.tsx` |
| `weight-wave` | Weight Wave | `gsap`, `@gsap/react` | `components/ui/text/weight-wave.tsx` |
| `glide-text` | Glide text | `gsap`, `@gsap/react` | `components/ui/text/glide-text.tsx` |
| `liquid-ripple` | Liquid Ripple | `gsap`, `@gsap/react` | `components/ui/text/liquid-ripple.tsx` |
| `word-morph` | Word Morph | `gsap`, `@gsap/react` | `components/ui/text/word-morph.tsx` |
| `image-peek` | Image Peek | `motion` | `components/ui/text/image-peek.tsx` |

### Sections (`4`)

| Slug | Title | Dependencies | Path |
| --- | --- | --- | --- |
| `marquee` | Marquee | none (ships CSS in registry) | `components/ui/sections/marquee.tsx` |
| `parallax-showcase` | Parallax showcase | `gsap`, `@gsap/react` | `components/ui/sections/parallax-showcase.tsx` |
| `drift-gallery` | Drift Gallery | `gsap`, `@gsap/react` | `components/ui/sections/drift-gallery.tsx` |
| `zoom-portal` | Zoom Portal | `gsap`, `@gsap/react` | `components/ui/sections/zoom-portal.tsx` |

---

## 6. Commands & Production URL

```bash
npm install          # install dependencies
npm run dev          # run local docs site on http://localhost:3000
npm run build        # sync registry.json homepage, build public/r, build Next.js app
npm run start        # serve production build
```

Set `NEXT_PUBLIC_SITE_URL` in production so both rendered install commands (`lib/site.ts`) and `registry.json` (`scripts/sync-registry.mjs`) point to your deployed domain.

---

## 7. Adding a New Component

1. Create `components/ui/<category>/<slug>.tsx` using standard Tailwind utilities (avoid site-only CSS variables).
2. Add its metadata, usage example, props list, and live preview in `lib/components.tsx`.
3. Add its entry in `registry.json` with an explicit `"target": "components/ui/<category>/<slug>.tsx"` path and accurate `"dependencies"`.
4. Run `npm run build` to regenerate `public/r/<slug>.json` and verify TypeScript + static routes.

---

## 8. Removed During Evolution

- `smooth-scroll` & `lenis` — removed in favor of native scrolling.
- `text-reveal` — replaced by `silk-rise`, `focus-pull`, `weight-wave`, and `glide-text`.
- `lucide-react` — replaced across the entire app with `@phosphor-icons/react`.
