// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  site: 'https://demo.example.com',

  // Hybrid: static by default, SSR pages opt-in with `export const prerender = false`
  output: 'static',
  adapter: cloudflare({
    imageService: 'compile',
  }),

  trailingSlash: 'ignore',

  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },

  server: {
    host: '0.0.0.0',
    port: 4321,
  },

  vite: {
    build: {
      cssMinify: true,
      minify: 'esbuild',
    },
  },
});
