# Changelog

All notable changes to this project are documented in this file.

## [Unreleased]

### Accessibility

- Raised dim micro-label colors to meet WCAG AA 4.5:1 contrast.
- Removed the redundant `aria-label` on the brand link so its accessible name
  matches its visible text.
- Gave each "View project" link a unique accessible name via a visually hidden
  project title.

### Performance

- Self-hosted JetBrains Mono (SIL OFL 1.1) and preloaded it, removing the
  render-blocking Google Fonts request and the third-party font chain.
- Changed the terminal cursor blink animation from `visibility` to `opacity` so
  it can be composited.

### Added

- `public/robots.txt`, `public/llms.txt`, `public/.well-known/ard.json`, and
  `public/.well-known/ai-catalog.json` for SEO and agentic-browsing discovery.
- Canonical link in `index.html`.
- `.github/workflows/release.yml`: builds the project on Node.js 20 and
  publishes a GitHub Release with a zipped `dist/` bundle when a `v*` tag is
  pushed.

### Documentation

- Updated `README.md` and `session.md`; added `ARCHITECTURE.md` and
  `CODE_GRAPH.md`.
- Corrected `.gitignore` so `index.html`, `public/` assets, and project
  documentation are tracked and deployable.

### Fixed

- Production build rendered a blank page with `Uncaught ReferenceError: React is
  not defined`. The project had no Vite config and no React plugin, so JSX was
  compiled with the classic runtime while `src/App.jsx` only imported hooks.
  Added `vite.config.js` with `@vitejs/plugin-react` (automatic JSX runtime).

### Changed

- Set `base: './'` in `vite.config.js` so built asset paths are relative and
  `dist/` can be served from a sub-path.
- Documented in `README.md` that the production build must be served over HTTP;
  opening `dist/index.html` via `file://` is blocked by browser CORS rules for
  ES modules.
