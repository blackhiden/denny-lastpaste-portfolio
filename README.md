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

## Tooling notes

- `vite.config.js` enables `@vitejs/plugin-react`, which compiles JSX with the
  automatic runtime. Without it, Vite falls back to the classic runtime and
  components that do not import `React` fail at runtime with
  `Uncaught ReferenceError: React is not defined`.
- `base: './'` keeps built asset paths relative, so `dist/` can be served from a
  sub-path (for example a GitHub Pages project site) without reconfiguration.

## Features

- Responsive single-page layout with sticky navigation and mobile menu
- Live Jember time display (Asia/Jakarta)
- Scroll-aware active navigation
- Interactive project filters
- Copy-to-clipboard handle control
- Reduced-motion support and keyboard focus states
- No UI framework; React + CSS + Lucide icons

## Content notes

Public repositories, upstream forks, homelab work, and project designs are deliberately distinguished. Projects labelled **In design**, **Architecture**, or **Implementation notes** should not be interpreted as released products. Review `CONTENT_SOURCES.md` before publishing and update any project status that has changed.

## Design reference

https://designmd.app/library/portfolio-dev-full-stack
