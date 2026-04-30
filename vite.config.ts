import path from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    target: 'es2022',
    sourcemap: false,
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        reame: path.resolve(__dirname, 'reame.html'),
        classi: path.resolve(__dirname, 'classi.html'),
      },
    },
  },
  server: {
    port: 5174,
    strictPort: false,
    open: false,
  },
});
