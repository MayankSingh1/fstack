import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://fstack-skills.vercel.app',
  integrations: [sitemap()],
  // The dev server may only read the repo files the site renders.
  vite: { server: { fs: { allow: ['.', '../skills', '../skill.json', '../package.json', '../README.md'] } } },
});
