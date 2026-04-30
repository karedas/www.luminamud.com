import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.luminamud.com',
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  server: {
    port: 5174,
  },
});
