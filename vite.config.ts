import { defineConfig, lazyPlugins } from 'vite-plus';
import vue from '@vitejs/plugin-vue';
import dts from 'vite-plugin-dts';
import { playwright } from 'vite-plus/test/browser-playwright';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  staged: {
    '*': 'vp check --fix',
  },
  fmt: {
    printWidth: 120,
    singleQuote: true,
    ignorePatterns: ['CHANGELOG.md'],
  },
  lint: {
    plugins: ['typescript', 'unicorn', 'oxc', 'vue', 'vitest'],
    categories: {
      correctness: 'error',
      suspicious: 'warn',
    },
    rules: {
      'vitest/valid-expect': [
        'error',
        {
          maxArgs: 2,
        },
      ],
      'vitest/require-mock-type-parameters': 'off',
      'unicorn/no-array-sort': 'off',
      'vite-plus/prefer-vite-plus-imports': 'error',
    },
    env: {
      builtin: true,
      browser: true,
    },
    ignorePatterns: ['dist', 'playground/dist'],
    options: {
      typeAware: true,
      // tsrs can't read Vue SFCs, so it rejects the named type exports from .vue files in
      // src/index.ts. vue-tsc (`npm run typecheck`) stays the type checker.
      typeCheck: false,
    },
    jsPlugins: [
      {
        name: 'vite-plus',
        specifier: 'vite-plus/oxlint-plugin',
      },
    ],
  },
  plugins: lazyPlugins(() => [
    // In tests there's no public dir, so leave /portraits/... URLs as plain strings.
    vue(process.env.VITEST ? { template: { transformAssetUrls: false } } : {}),
    dts({
      tsconfigPath: './tsconfig.build.json',
      entryRoot: 'src',
    }),
  ]),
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
