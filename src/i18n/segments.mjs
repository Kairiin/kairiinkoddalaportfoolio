// Finds translatable text in the project HTML: the innermost text blocks (p, li, headings, captions...),
// with their inline markup (b, a, ...) kept inside, plus alt / aria-label attributes.
const BLOCKS = 'p|li|h2|h3|h4|figcaption|dt|dd|blockquote|q|cite|small|button|summary|td|th';
const norm = (s) => s.replace(/\s+/g, ' ').trim();
const blockRe = new RegExp(`(<(${BLOCKS})\\b[^>]*>)((?:(?!<(?:${BLOCKS})\\b)[\\s\\S])*?)(</\\2>)`, 'g');
const statRe = /(<b>)([^<]+)(<\/b>\s*<span>)([^<]+)(<\/span>)/g; // stat tiles: <b>0 of 10</b><span>…</span>
// A quote followed by its <cite>: the blockquote itself is not a leaf, so it is handled here.
const quoteRe = /(<blockquote\b[^>]*>\s*)“([^<]+?)”(\s*<cite>)/g;
const attrRe = /\b(alt|aria-label|title)="([^"]+)"/g;

export function* segments(html) {
  for (const m of html.matchAll(quoteRe)) yield norm(m[2]);
  for (const m of html.matchAll(statRe)) { yield norm(m[2]); yield norm(m[4]); }
  for (const m of html.matchAll(blockRe)) if (/[A-Za-zÕÄÖÜõäöü]/.test(m[3].replace(/<[^>]+>/g, ''))) yield norm(m[3]);
  for (const m of html.matchAll(attrRe)) yield norm(m[2]);
}

// Replace every segment found in `dict` (English -> Estonian); report the ones that are missing.
export function localizeHtml(html, dict, missing) {
  const pick = (en) => {
    const hit = dict[norm(en)];
    if (hit === undefined) { missing?.add(norm(en)); return null; }
    return hit;
  };
  html = html.replace(quoteRe, (all, a, q, c) => {
    const et = pick(q);
    return et === null ? all : `${a}“${et}”${c}`;
  });
  html = html.replace(statRe, (all, a, b, c, d, e) => {
    const x = pick(b), y = pick(d);
    return a + (x ?? b) + c + (y ?? d) + e;
  });
  html = html.replace(blockRe, (all, open, _t, inner, close) => {
    if (!/[A-Za-zÕÄÖÜõäöü]/.test(inner.replace(/<[^>]+>/g, ''))) return all;
    const et = pick(inner);
    return et === null ? all : open + et + close;
  });
  html = html.replace(attrRe, (all, name, v) => {
    const et = pick(v);
    return et === null ? all : `${name}="${et.replace(/"/g, '&quot;')}"`;
  });
  return emphasise(html);
}

// Design terms that stay English in the Estonian text, shown in italics. Only text between tags is touched.
const TERMS = [
  'developer handoff', 'handoff', 'personas?', 'user research', 'UX research', 'UX audit', 'UX notes', 'UI design', 'co-design', 'service blueprints?', 'stakeholder map', 'system map',
  'experience map', 'mind map', '5 Whys', 'How might we', 'Crazy ?8', 'Double Diamond', 'Starter Kits?', 'onboarding', 'chips', 'tokens?',
  'brand book', 'brand templates?', 'workshops?', 'tree testing', 'auto layout', 'wireframes?',
];
const termRe = new RegExp(`(?<![\\p{L}-])((?:${TERMS.join('|')})(?:’\\p{L}+)?)(?![\\p{L}])`, 'giu');
export const emphasise = (html) =>
  html.split(/(<[^>]+>)/).map((part) => (part.startsWith('<') ? part : part.replace(termRe, '<em lang="en">$1</em>'))).join('');
