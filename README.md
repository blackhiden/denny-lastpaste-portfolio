# Denny Lastpaste — React Portfolio

A responsive, single-page React portfolio based on the **Portfolio Dev Full-Stack** design reference from DesignMD.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Previewing the production build

`npm run build` writes a static bundle to `dist/`. Always view it through an HTTP
server (`npm run preview`, or any static file server pointed at `dist/`).

Opening `dist/index.html` directly from the filesystem (`file://`) shows a blank
page: browsers block ES module scripts and stylesheets loaded from `file://`
because their origin is `null` (CORS). This is a browser security restriction,
not a build error. Use `npm run preview` instead.

## Releases

Releases are automated by `.github/workflows/release.yml`. Pushing a tag that
matches `v*` (for example `v1.0.0`) runs `npm ci` and `npm run build` on Node.js
20, zips the `dist/` bundle as `denny-lastpaste-portfolio-<tag>.zip`, and
publishes a GitHub Release for that tag with the archive attached and
auto-generated release notes.

```bash
git tag v1.0.0
git push origin v1.0.0
```

The workflow needs no extra secrets: it uses the default `GITHUB_TOKEN` with
`contents: write` permission. Re-running a failed job for the same tag is safe;
the release step fails if the release already exists, so delete the release
before retrying a partially published one.

## Tooling notes

- `vite.config.js` enables `@vitejs/plugin-react`, which compiles JSX with the
  automatic runtime. Without it, Vite falls back to the classic runtime and
  components that do not import `React` fail at runtime with
  `Uncaught ReferenceError: React is not defined`.
- `base: './'` keeps built asset paths relative, so `dist/` can be served from a
  sub-path (for example a GitHub Pages project site) without reconfiguration.

## Fonts

JetBrains Mono is self-hosted from `public/fonts/` under the SIL Open Font
License 1.1 (see `public/fonts/OFL.txt`). `index.html` preloads the latin
variable font and `src/styles.css` declares it with `font-display: swap`, so the
site does not depend on Google Fonts at runtime.

## Static metadata

- `public/robots.txt` — crawl policy.
- `public/llms.txt` — LLM-friendly site summary and links.
- `public/.well-known/ard.json` — Agentic Resource Discovery manifest. It is
  intentionally empty because the portfolio does not expose agentic resources
  (MCP tools, A2A agents, or skills).
- `public/.well-known/ai-catalog.json` — legacy AI Catalog manifest kept for
  Lighthouse 13.5.0 compatibility; it is also intentionally empty.

## Features

- Responsive single-page layout with sticky navigation and mobile menu
- Live Jember time display (Asia/Jakarta)
- Scroll-aware active navigation
- Interactive project filters
- Copy-to-clipboard handle control
- Reduced-motion support and keyboard focus states
- No UI framework; React + CSS + Lucide icons
- Self-hosted JetBrains Mono with `font-display: swap` and a preload hint

## Content notes

Public repositories, upstream forks, homelab work, and project designs are deliberately distinguished. Projects labelled **In design**, **Architecture**, or **Implementation notes** should not be interpreted as released products. Review `CONTENT_SOURCES.md` before publishing and update any project status that has changed.

## Design reference

https://designmd.app/library/portfolio-dev-full-stack
