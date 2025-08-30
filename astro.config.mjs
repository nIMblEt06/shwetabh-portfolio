// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: 'https://shwetabhniket.dev', // Update with your actual domain
  integrations: [
    tailwind(),
    sitemap(),
    mdx()
  ],
  vite: {
    ssr: {
      external: ["svgo"]
    }
  }
});
