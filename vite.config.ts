/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import dts from 'vite-plugin-dts';
import { playwright } from '@vitest/browser-playwright';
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
    globals: true,
    // Reset recorded mock calls (e.g. the mocked playSound) before every test.
    clearMocks: true,
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          environment: 'jsdom',
          setupFiles: ['./tests/setup.ts'],
          include: ['tests/**/*.test.ts'],
          exclude: ['tests/browser/**'],
          // Node 25+ ships its own localStorage global (undefined without --localstorage-file),
          // which shadows jsdom's. Turn it off so tests get jsdom's storage.
          execArgv: ['--no-experimental-webstorage'],
        },
      },
      {
        // Real Chromium, for what jsdom can't do: layout, stacking, clipping, CSS transitions.
        extends: true,
        // Vue's bundler build and Testing Library read process.env, which browsers don't have.
        define: { 'process.env.NODE_ENV': JSON.stringify('test'), 'process.env': '{}' },
        test: {
          name: 'browser',
          setupFiles: ['./tests/browser/setup.ts'],
          include: ['tests/browser/**/*.test.ts'],
          browser: {
            enabled: true,
            provider: playwright(),
            headless: true,
            instances: [{ browser: 'chromium', viewport: { width: 1024, height: 768 } }],
          },
        },
      },
    ],
    coverage: {
      provider: 'v8',
      // Measure the library only; the playground is a docs app.
      include: ['src/**/*.{ts,vue}'],
      exclude: ['playground/**', 'tests/**'],
      reporter: ['text-summary', 'html', 'json-summary'],
      // Just under current coverage, so it can't quietly drop. Raise these as tests are added.
      thresholds: { statements: 85, branches: 68, functions: 87, lines: 86 },
    },
    // Tests use inline templates, which need Vue's runtime compiler build.
    alias: {
      vue: 'vue/dist/vue.esm-bundler.js',
      '@joshbrowndev/materia-vui': fileURLToPath(new URL('./src/index.ts', import.meta.url)),
    },
  },
});
