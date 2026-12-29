# Glyder UI

Animated React component library built with Next.js (App Router), TypeScript, Tailwind CSS v4, Motion, and GSAP. Uses native scrolling and respects `prefers-reduced-motion`.

```bash
npm install
npm run dev          # docs site at http://localhost:3000
npm run build        # syncs registry URL, runs shadcn build, then next build
```

## Routes

- `/` — Landing page with live demo, workflow strip, featured components, and section grid
- `/components` — Complete searchable catalog of all components
- `/components/[category]` — Category gallery
- `/components/[category]/[slug]` — Interactive preview, syntax-highlighted code, install commands, usage, props, TOC, and previous/next links

## Production URL (`NEXT_PUBLIC_SITE_URL`)

Set `NEXT_PUBLIC_SITE_URL` in your environment (defaults to `http://localhost:3000` in development).

- App install commands read `SITE_URL` from `lib/site.ts`.
- Because `registry.json` is static JSON and cannot read `process.env`, `scripts/sync-registry.mjs` updates `registry.json`'s `homepage` field automatically before `shadcn build`.

## Installing components

```bash
npx shadcn@latest add http://localhost:3000/r/magnetic-button.json
```

Each file entry in `registry.json` defines an explicit `target` (`components/ui/<category>/<slug>.tsx`) so installed paths always match the usage imports. All components use standard Tailwind neutral + `dark:` classes and explicit cobalt `#2b3bd6` accents—no site-specific CSS variables are required.

`marquee` ships its `@keyframes marquee` and `@media (prefers-reduced-motion: reduce)` rules inside `registry.json` so `shadcn add` appends them to `app/globals.css` automatically.

## Adding a new component

1. Add the component file in `components/ui/<category>/<slug>.tsx` using standard Tailwind utilities (avoid site-only tokens).
2. Add its entry and live preview in `lib/components.tsx`.
3. Add its registry entry in `registry.json` with an explicit `target` path.
