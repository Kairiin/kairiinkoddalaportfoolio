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

## Adding a project

Add an entry to `src/data/projects.json`, put its images in `public/img/`, and
add its card picture to the `media` map in `src/pages/index.astro`. Use `url()`
for image paths in code. Paths in the JSON HTML are rebased automatically.

## Deploy

Every push to `main` builds and deploys through `.github/workflows/pages.yml`.
`netlify.toml` is kept for deploying on Netlify instead.
