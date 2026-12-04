import type { APIRoute } from 'astro';
import { url } from '../lib/url';

// Generated from the configured site URL, so it can never point at a different domain than the canonical tags.
export const GET: APIRoute = ({ site }) => {
  const origin = site ? site.href.replace(/\/$/, '') : '';
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${origin}${url('/sitemap-index.xml')}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
