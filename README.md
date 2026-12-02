# KUIA: portfolio

Portfolio of Kairiin Koddala (KUIA), UX/UI designer in Tallinn.
Built with [Astro](https://astro.build). The hero sphere is a small React island
using [react-three-fiber](https://github.com/pmndrs/react-three-fiber).
Live on GitHub Pages: https://kairiin.github.io/kairiinkoddalaportfoolio/

## Run it

    npm install
    npm run dev      # http://localhost:4321
    npm run build    # outputs to dist/
    npm run preview  # preview the production build

## Structure

    src/
      pages/index.astro      home: hero, work grid, specialties, about
      pages/[slug].astro     one case study per project in projects.json
      data/projects.json     all project content (text, images, colours)
      components/            Nav, SiteFooter, Breath.jsx (3D sphere)
      layouts/Base.astro     shared <head>, nav, footer
      styles/                global.css, home.css, case.css
      scripts/               nav.js, home.js, transition.js
      lib/url.ts             prefixes paths with the site base (GitHub Pages)
    public/                  static files: favicon, robots.txt, img/

## Design tokens

All live in `:root` in `src/styles/global.css`. Use them, never raw values.

| Group | Tokens |
|---|---|
| Colour | `--paper` `--paper-alt` `--ink` `--ink-soft` `--muted` `--accent` `--lilac` |
| Type | `--fs-display` `--fs-heading` `--fs-statement` `--fs-lead` `--fs-body`, plus roles `--fs-xl` `--fs-name` `--fs-title` `--fs-stat` |
| Space | `--gutter` `--gap` `--section-y` `--tile-pad` |
| Shape | `--radius-pill` `--radius-s` |
| Motion | `--ease` `--dur-fast` `--dur-base` `--dur-slow` `--dur-xl` |
| Focus | `--focus` (accent; lilac on dark sections) |

Breakpoints: 900px (tablet), 760px (mobile). One typeface (Inter Tight).
Every `:hover` effect on a link or button has a matching `:focus-visible`.

Class naming: components have no page prefix (`btn`, `work-card`, `spec-card`);
page sections do (`intro-`, `hero-`, `case-`). The 3D sphere reads its colours
from the tokens, so changing `--accent` recolours it too.

## Adding a project

Add an entry to `src/data/projects.json`, put its images in `public/img/`, and
add its card picture to the `media` map in `src/pages/index.astro`. Use `url()`
for image paths in code. Paths in the JSON HTML are rebased automatically.

## Deploy

Every push to `main` builds and deploys through `.github/workflows/pages.yml`.
`netlify.toml` is kept for deploying on Netlify instead.
