import { defineConfig } from 'astro/config';

export default defineConfig({
  // GitHub Pages siteyi /depo-adi/ altında yayınlar, bu klasör BASE_PATH ile gelir. Vercel'de ve yerelde kök kullanılır.
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'always' },
});
