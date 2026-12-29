# Motion Kit
    npm install
    npm run dev          # docs site at http://localhost:3000
    npx shadcn build     # writes installable files to public/r

Install a component into another shadcn project (while this site runs):

    npx shadcn@latest add http://localhost:3000/r/magnetic-button.json

New component: add the file in components/ui/<category>, a demo in lib/components.tsx, an entry in registry.json.

Marquee needs this in your CSS:

    @keyframes marquee { to { transform: translateX(-50%); } }

Browsing: add each new component to lib/components.tsx (this replaces adding a demo in lib/components.tsx).
