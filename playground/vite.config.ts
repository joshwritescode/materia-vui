import { defineConfig } from 'vite-plus';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  // Served from a subpath on GitHub Pages (/materia-vui/); the deploy workflow sets this.
  base: process.env.PLAYGROUND_BASE ?? '/',
  plugins: [vue()],
  resolve: {
    alias: {
      // Develop against the library source, not dist.
      '@joshbrowndev/materia-vui': fileURLToPath(new URL('../src/index.ts', import.meta.url)),
    },
  },
});
