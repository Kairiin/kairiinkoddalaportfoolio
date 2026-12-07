import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// `site` and `base` come from the deploy workflow (.github/workflows/pages.yml).
// The fallbacks below are for local builds and Netlify.
export default defineConfig({
  site: process.env.SITE_URL || 'https://kuia.netlify.app',
  base: process.env.SITE_BASE || '/',
  integrations: [sitemap({ lastmod: new Date(), i18n: { defaultLocale: 'en', locales: { en: 'en', et: 'et' } } })],
  build: {
    inlineStylesheets: 'auto',
  },
});
