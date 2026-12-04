import type { APIRoute } from 'astro';
import projects from '../data/projects.json';
import { url } from '../lib/url';

// A plain-text summary for AI assistants and crawlers, built from the same data as the case pages.
export const GET: APIRoute = ({ site }) => {
  const origin = site ? site.href.replace(/\/$/, '') : '';
  const abs = (p: string) => `${origin}${url(p)}`;
  const lines = [
    '# Kairiin Koddala',
    '',
    '> UX/UI designer in Tallinn, Estonia. UX research, interface and interaction design, and design systems handed over to developers. Studying BA Digital Product Design at the Estonian Academy of Arts (EKA), 2023–26. Writes and speaks Estonian and English.',
    '',
    '## Selected work',
    ...projects.map((p) => `- [${p.name}](${abs(`/${p.slug}/`)}): ${p.desc}`),
    '',
    '## Other',
    `- [Other work](${abs('/other-work/')}): smaller projects, photos and animations`,
    `- [Design system](${abs('/design-system/')}): tokens, type, space, components and accessibility rules behind this site`,
    '- [LinkedIn](https://www.linkedin.com/in/kairiin-koddala-7a9132258/)',
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
