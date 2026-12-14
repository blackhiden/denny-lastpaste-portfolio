# Code Graph

## File tree

```
.
├── .github/workflows/release.yml
├── index.html
├── vite.config.js
├── package.json
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── llms.txt
│   ├── .well-known/ard.json
│   ├── .well-known/ai-catalog.json
│   └── fonts/
│       ├── jetbrains-mono-latin-v24.woff2
│       └── OFL.txt
└── src/
    ├── main.jsx
    ├── App.jsx
    └── styles.css
```

## Runtime graph

```
index.html
  └── src/main.jsx
        └── <App /> (src/App.jsx)
              ├── data: socialLinks, projects, focusAreas, toolbox, writing,
              │         filters, navItems
              ├── components: ProjectVisual, SocialLink
              ├── state: activeSection, filter, menuOpen, clock, copied,
              │          scrollProgress
              ├── effects: clock interval, scroll progress, IntersectionObserver
              └── sections: hero, about, focus, work, toolbox, writing, contact
```

## Key symbols

- `App` — page root and all state/effects.
- `ProjectVisual` — decorative project card artwork.
- `SocialLink` — contact/social anchor.
- `projects` — project cards and filter categories.
- `focusAreas` — three focus cards.
- `toolbox` — grouped tool list.
- `writing` — blog article rows.
- `navItems` — section ids and labels.

## CSS map

- Tokens and reset: `:root`, `*`, `html`, `body`, `button`, `a`, `.sr-only`.
- Shell/header/nav: `.site-shell`, `.site-header`, `.nav-*`, `.brand`.
- Hero: `.hero-*`, `.terminal-*`, `.art-*`.
- About: `.about-*`, `.facts-*`, `.education-*`.
- Focus: `.focus-*`, `.tag-*`.
- Work: `.work-*`, `.project-*`, `.visual-*`, `.filter-*`.
- Toolbox: `.toolbox-*`.
- Writing: `.writing-*`.
- Contact/footer: `.contact-*`, `.social-*`, `.site-footer`, `.footer-*`.
- Motion: `.reveal`, `@keyframes reveal-up`, `@keyframes card-enter`,
  `@keyframes blink`, `prefers-reduced-motion`.
