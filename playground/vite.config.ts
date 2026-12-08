import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  plugins: [vue()],
  resolve: {
    alias: {
      // Develop against the library source, not dist.
      '@joshbrowndev/materia-vui': fileURLToPath(new URL('../src/index.ts', import.meta.url)),
    },
  },
});
