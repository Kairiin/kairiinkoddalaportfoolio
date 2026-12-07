// Two languages: English at the root, Estonian under /et/. English text is the key; Estonian lives in
// et-ui.json (page chrome) and et-content.json (case studies, other work). A missing entry falls back
// to English and is listed at the end of the build.
import { url } from '../lib/url';
import content from './et-content.json';
import ui from './et-ui.json';
import { localizeHtml, emphasise } from './segments.mjs';

export type Lang = 'en' | 'et';
export const LANGS: Lang[] = ['en', 'et'];

const dict: Record<string, string> = { ...content, ...ui };
const missing = new Set<string>();
if (typeof process !== 'undefined') {
  process.on('exit', () => {
    if (missing.size) console.warn(`\n[i18n] ${missing.size} text(s) without an Estonian translation:\n - ${[...missing].join('\n - ')}\n`);
  });
}

export const langOf = (pathname: string): Lang => (/^\/et(\/|$)/.test(pathname) ? 'et' : 'en');

/** Translate one English string (plain text or inline HTML). */
export const t = (lang: Lang, en: string): string => {
  if (lang === 'en') return en;
  const hit = dict[en.replace(/\s+/g, ' ').trim()];
  if (hit === undefined) { missing.add(en); return en; }
  return hit;
};

/** Like t(), for HTML contexts (set:html): design terms get italics. */
export const th = (lang: Lang, en: string): string => (lang === 'et' ? emphasise(t(lang, en)) : en);

/** Link to a page in the given language. Assets (images, PDF) use plain url(). */
export const lurl = (lang: Lang, path: string): string => url(lang === 'et' ? '/et' + path : path);

/** The same page in the other language, for the language switch and hreflang. */
export const swapPath = (pathname: string, to: Lang): string => {
  const bare = pathname.replace(/^\/et(?=\/|$)/, '') || '/';
  return to === 'et' ? '/et' + (bare === '/' ? '/' : bare) : bare;
};

/** A case study with its text in the given language. */
export function localizeProject<T extends { name: string; kind: string; desc: string; sections: any[]; next?: { slug: string; name: string } }>(p: T, lang: Lang): T {
  if (lang === 'en') return p;
  const miss = new Set<string>();
  const out = {
    ...p,
    name: t(lang, p.name),
    kind: t(lang, p.kind),
    desc: t(lang, p.desc),
    next: p.next && { ...p.next, name: t(lang, p.next.name) },
    sections: p.sections.map((s) => ({
      ...s,
      label: s.label && th(lang, s.label),
      title: s.title && th(lang, s.title),
      // The Estonian quotes come with an English translation; the Estonian page does not need it.
      html: localizeHtml(s.html.replace(/<p class="rec-tr">[\s\S]*?<\/p>/g, ''), dict, miss),
    })),
  };
  miss.forEach((m) => missing.add(m));
  return out;
}
