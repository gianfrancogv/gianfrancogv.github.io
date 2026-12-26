import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';

// Vercel gives the public address at build time. Anywhere else, set SITE_URL.
const { SITE_URL, VERCEL_PROJECT_PRODUCTION_URL: vercel } = process.env;

export default defineConfig({
  site: SITE_URL || (vercel ? `https://${vercel}` : undefined),
  integrations: [vue()],
  devToolbar: { enabled: false },
});
