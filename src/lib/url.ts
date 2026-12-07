// Prefix root-relative paths with the site's base (needed for GitHub Pages project sites).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (p: string) => base + p;
// Rewrites root-relative src/href/poster attributes inside stored HTML.
export const rebase = (html: string) =>
  html.replace(/(src|href|poster)="\/(?!\/)/g, `$1="${base}/`);
