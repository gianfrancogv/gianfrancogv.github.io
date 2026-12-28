import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';

export default defineConfig({
  site: 'https://gianfrancogv.github.io',
  integrations: [vue()],
  devToolbar: { enabled: false },
});
