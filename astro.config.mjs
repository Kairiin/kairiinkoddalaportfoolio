import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

// TODO: change `site` to your real URL once the domain is set up.
// Netlify will give you something like https://kuia.netlify.app first.
export default defineConfig({
  site: process.env.SITE_URL || 'https://kuia.netlify.app',
  base: process.env.SITE_BASE || '/',
  integrations: [react(), sitemap()],
  build: {
    inlineStylesheets: 'auto',
  },
});
