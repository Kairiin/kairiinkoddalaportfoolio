import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

// `site` and `base` come from the deploy workflow (.github/workflows/pages.yml).
// The fallbacks below are for local builds and Netlify.
export default defineConfig({
  site: process.env.SITE_URL || 'https://kuia.netlify.app',
  base: process.env.SITE_BASE || '/',
  integrations: [react(), sitemap({ lastmod: new Date() })],
  build: {
    inlineStylesheets: 'auto',
  },
});
