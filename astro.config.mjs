import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: change `site` to your real URL once the domain is set up.
// Netlify will give you something like https://kuia.netlify.app first.
export default defineConfig({
  site: process.env.SITE_URL || 'https://kuia.netlify.app',
  base: process.env.SITE_BASE || '/',
  integrations: [sitemap()],
  build: {
    inlineStylesheets: 'auto',
  },
});
