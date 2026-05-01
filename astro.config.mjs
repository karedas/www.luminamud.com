import mdx from '@astrojs/mdx';
import starlight from '@astrojs/starlight';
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
  integrations: [
    starlight({
      title: 'Lumina Docs',
      description: 'Documentazione del client di gioco di Lumina MUD',
      locales: {
        root: { label: 'Italiano', lang: 'it' },
      },
      social: [],
      logo: {
        src: './src/assets/logo-gold.svg',
        alt: 'Lumina',
      },
      customCss: ['./src/styles/starlight-theme.css'],
      components: {
        SiteTitle: './src/components/starlight/site-title.astro',
      },
      sidebar: [
        {
          label: 'Client',
          items: [
            {
              label: 'Guide',
              autogenerate: { directory: 'docs/client/guide' },
            },
            {
              label: 'Comandi',
              items: [{ label: 'Comandi base', link: '/docs/client/comandi/base' }],
            },
          ],
        },
      ],
      disable404Route: true,
    }),
    mdx(),
  ],
});
