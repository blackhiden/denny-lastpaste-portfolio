# Architecture

## Overview

Single-page static React portfolio for Denny Lastpaste. Vite builds the app into
`dist/`; there is no server-side runtime, database, or API.

## Stack

- React 19 + React DOM
- Vite 7 with `@vitejs/plugin-react` (automatic JSX runtime)
- Lucide React icons
- Plain CSS (`src/styles.css`)
- Self-hosted JetBrains Mono (SIL OFL 1.1)

## Entry points

- `index.html` — document shell, metadata, font preload, `#root`.
- `src/main.jsx` — mounts `<App />` into `#root` under `React.StrictMode`.
- `src/App.jsx` — all page content, data arrays, and interactive behavior.
- `src/styles.css` — design tokens, layout, responsive rules, animations.

## Data flow

`App.jsx` owns the content as local constants (`projects`, `focusAreas`,
`toolbox`, `writing`, `socialLinks`, `navItems`). Component state covers the
active section, project filter, mobile menu, live Jember clock, copy-handle
feedback, and scroll progress. There is no network data fetching.

## Rendering and interaction

- `IntersectionObserver` tracks the active section for navigation.
- `scroll`/`resize` listeners update the top progress bar.
- `Intl.DateTimeFormat` renders the Asia/Jakarta clock.
- Project filters derive `visibleProjects` with `useMemo`.
- `navigator.clipboard` copies the `blackhiden` handle.
- `prefers-reduced-motion` disables animations.

## Styling

CSS custom properties in `:root` define the palette and typography. The layout
uses CSS Grid/Flexbox with breakpoints at 980px, 760px, and 420px. Dim
micro-labels use `--dim` (`#748388`) to meet WCAG AA contrast.

## Static assets and metadata

- `public/fonts/` — self-hosted JetBrains Mono and its OFL license.
- `public/robots.txt` — crawl policy.
- `public/llms.txt` — LLM-friendly summary and links.
- `public/.well-known/ard.json` — ARD manifest (intentionally empty).
- `public/.well-known/ai-catalog.json` — legacy AI Catalog manifest for
  Lighthouse 13.5.0 compatibility (intentionally empty).
- `public/favicon.svg` — site icon.

## Build and deployment

`npm run build` writes `dist/`. `base: './'` keeps asset URLs relative so the
bundle can be served from a sub-path. Serve `dist/` over HTTP; `file://` is
blocked by browser CORS rules for ES modules. `npm run preview` serves the
production build locally.

## CI/CD

`.github/workflows/release.yml` is the only workflow. It triggers on `v*` tag
pushes, builds the bundle on Node.js 20 with `npm ci` + `npm run build`, zips
`dist/` into `denny-lastpaste-portfolio-<tag>.zip`, and creates a GitHub Release
for the tag with that archive attached. It uses the default `GITHUB_TOKEN`
(`contents: write`); no repository secrets are required. There is no deployment
step — hosting is configured outside this repository.

## Constraints

- No database or schema.
- No server-side rendering.
- No UI framework beyond React and plain CSS.
- Content is edited directly in `src/App.jsx`; see `CONTENT_SOURCES.md` before
  publishing.
