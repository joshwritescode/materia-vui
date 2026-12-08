/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import dts from 'vite-plugin-dts';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  plugins: [
    // In tests there's no public dir, so leave /portraits/... URLs as plain strings.
    vue(process.env.VITEST ? { template: { transformAssetUrls: false } } : {}),
    dts({
      tsconfigPath: './tsconfig.build.json',
      entryRoot: 'src',
      rollupTypes: false,
    }),
  ],
  build: {
    lib: {
      entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
      formats: ['es'],
      fileName: () => 'index.js',
    },
    sourcemap: true,
    cssCodeSplit: false,
    rollupOptions: {
      external: ['vue', 'reka-ui', /^reka-ui\//, /^@vueuse\//],
      output: { preserveModules: false },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./tests/setup.ts'],
    include: ['tests/**/*.test.ts'],
    // Node 25+ ships its own localStorage global (undefined without --localstorage-file),
    // which shadows jsdom's. Turn it off so tests get jsdom's storage.
    execArgv: ['--no-experimental-webstorage'],
    // Tests use inline templates, which need Vue's runtime compiler build.
    alias: {
      vue: 'vue/dist/vue.esm-bundler.js',
      '@joshbrowndev/materia-vui': fileURLToPath(new URL('./src/index.ts', import.meta.url)),
    },
  },
});
