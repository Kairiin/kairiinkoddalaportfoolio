# KAIRIIN: portfolio

Portfolio of Kairiin Koddala, UX/UI designer in Tallinn.
Built with [Astro](https://astro.build): static pages, a little vanilla JS, self-hosted
Inter Tight (`@fontsource`), no framework runtime.
Live at https://kairiin.ee (GitHub Pages, custom domain via `public/CNAME`).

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
      components/            Nav, SiteFooter
      layouts/Base.astro     shared <head>, nav, footer
      styles/                global.css, home.css, case.css
      scripts/               nav.js, home.js, transition.js
      lib/url.ts             prefixes paths with the site base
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
page sections do (`intro-`, `hero-`, `case-`). 
## Adding a project

Add an entry to `src/data/projects.json`, put its images in `public/img/`, and
add its card picture to the `media` map in `src/pages/index.astro`. Use `url()`
for image paths in code. Paths in the JSON HTML are rebased automatically.

## Deploy

Every push to `main` builds and deploys through `.github/workflows/pages.yml`.
`netlify.toml` is kept for deploying on Netlify instead.
The site is served from the domain root (`SITE_BASE=/`), so `public/CNAME` must stay.

Images are WebP (except `og.jpg`, which social previews need as JPEG). Requires Node 22+.
Link previews use `public/img/og.jpg`; regenerate it with `node tools/make-og.mjs`.
