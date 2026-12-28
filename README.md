# Smart Pick & Drop Lift

Premium prototype website for Smart Pick & Drop Lift — door-to-door shared and
private car lift between Dubai and Abu Dhabi from AED 85.

Built with **Next.js** (App Router, TypeScript, static export). Same-to-same
conversion of the approved prototype: instant quote estimator with WhatsApp
prefill, routes, daily/weekly/monthly plans, 13-vehicle fleet with filters,
rates, services, pickup-area search, FAQ, guides, policy dialogs, 3D icons
and animations, reduced-motion support.

Live website: https://mskhan112233.github.io/smart-pick-drop-lift/

## Structure

- `src/app/` — Next.js App Router pages, layout and global CSS
- `src/components/` — reusable section components (Header, Hero, Quote, …)
- `src/hooks/` — interaction logic hook
- `src/data/` — static data (areas, prices, fleet, plans, FAQ, guides, images)

## Develop

```bash
npm install
npm run dev
```

## Build for GitHub Pages

```bash
NEXT_PUBLIC_BASE_PATH=/smart-pick-drop-lift npm run build
```

This generates the static site in `out/`, which is published to the
`gh-pages` branch. The `main` branch holds the Next.js source code.

Note: sample reviews and policy texts are labelled prototype placeholders to
replace with verified reviews and final policies before launch. Weekly and
larger-vehicle prices are confirmed on WhatsApp.
