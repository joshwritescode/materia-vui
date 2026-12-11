import { defineConfig, lazyPlugins } from 'vite-plus';
import vue from '@vitejs/plugin-vue';
import unpluginVue from 'unplugin-vue/rolldown';
import { playwright } from 'vite-plus/test/browser-playwright';
import { execFileSync } from 'node:child_process';
import { rmSync } from 'node:fs';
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
  ]),
  // The library build (`vp pack`, tsdown). dependencies and peerDependencies (reka-ui, vue)
  // stay external by default.
  pack: {
    entry: ['./src/index.ts'],
    format: 'esm',
    platform: 'neutral',
    sourcemap: true,
    tsconfig: './tsconfig.build.json',
    plugins: [unpluginVue({ isProduction: true })],
    // Declarations for .vue files come from vue-tsc, which needs the tsc generator.
    dts: { generator: 'tsc', tsc: { vue: true } },
    // The build:prepare hook cleans dist itself, since tsdown would delete the stylesheet.
    clean: false,
    hooks: {
      // Write dist/styles.css and its fonts first, so publint and attw check the whole package.
      'build:prepare': () => {
        rmSync('dist', { recursive: true, force: true });
        execFileSync(process.execPath, ['scripts/build-css.mjs'], { stdio: 'inherit' });
      },
    },
    publint: { level: 'error' },
    // The package is ESM-only, so skip the CommonJS and node10 checks of the strict profile.
    // styles.css can't have types, so attw only checks the JS entry.
    attw: { profile: 'esm-only', level: 'error', excludeEntrypoints: ['./styles.css'] },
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
