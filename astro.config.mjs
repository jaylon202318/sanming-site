// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  integrations: [mdx()],
  image: {
    domains: ['images.unsplash.com', 'images.pexels.com', 'cdn.pixabay.com'],
  },
  site: 'https://sanming-guide.pages.dev',
  output: 'static',
});
