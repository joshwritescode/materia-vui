# materia-vui

A Vue 3 port of [materia-ui](https://github.com/bruceblay/materia-ui): a component library that recreates the 1997 PlayStation _Final Fantasy VII_ menu system, rebuilt with Vue 3, the Composition API (`<script setup>`), TypeScript and Vite.

**[Try the playground](https://joshwritescode.github.io/materia-vui/)**: every component, live, with code samples.

**For AI assistants:** [`llms.txt`](https://joshwritescode.github.io/materia-vui/llms.txt) indexes Markdown docs for every component (usage, props, events, slots and an example), and [`llms-full.txt`](https://joshwritescode.github.io/materia-vui/llms-full.txt) has them all in one file. Both are generated from the source on every deploy.

## Install

```bash
npm install @joshbrowndev/materia-vui
```

`vue` (^3.5) is a peer dependency.

## Quick start

```ts
// main.ts
import { createApp } from 'vue';
import '@joshbrowndev/materia-vui/styles.css';
import App from './App.vue';

createApp(App).mount('#app');
```

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { SoundProvider, Window, Button, Command, CommandItem } from '@joshbrowndev/materia-vui';

const choice = ref<string | null>('item');
</script>

<template>
  <SoundProvider>
    <Window>
      <Command v-model="choice" aria-label="Main Menu">
        <CommandItem value="item">Item</CommandItem>
        <CommandItem value="magic">Magic</CommandItem>
        <CommandItem value="materia">Materia</CommandItem>
      </Command>
      <Button @click="console.log(choice)">Continue</Button>
    </Window>
  </SoundProvider>
</template>
```

Add `class="mako-root"` to `<body>` (or a wrapper element) to apply the base font and background.

## Sound

`<SoundProvider>` enables the menu sound effects for everything inside it. `useSound()` returns a **reactive** object, so read `sound.enabled` directly instead of destructuring it.

## Toasts

```ts
import { createToaster } from '@joshbrowndev/materia-vui';

const toaster = createToaster();
toaster('Received "Sniper CR" !', { description: 'Added to inventory.' });
toaster('Saved to FILE 01', { action: { label: 'OK', onAction: () => {} } });
toaster.promise(save(), { loading: 'Saving...', success: 'Saved!' });
```

```vue
<Toaster :toaster="toaster" />
```

## Themes

Set `data-mako-theme` on `<html>` to `mako`, `crimson`, `amethyst`, `midnight` or `gold` (unset gives Classic Blue), or pass custom corners to any window with `<Window :corners="['#400080', '#200060', '#100040', '#000010']">`.

## Development

```bash
npm install
npx playwright install chromium  # once, for the browser tests
npm run dev            # playground at http://localhost:5173 (uses library source)
npm test               # all tests: jsdom unit tests and real-browser tests
npm run test:unit      # jsdom only (tests/**, fast)
npm run test:browser   # headless Chromium only (tests/browser/**)
npm run test:coverage  # all tests with a coverage report in coverage/
npx vp check           # format check and lint in one pass
npm run lint           # lint (Oxlint, via vp lint)
npm run format         # format (Oxfmt, via vp fmt); format:check only checks
npm run typecheck      # vue-tsc
npm run build          # vp pack: dist/index.js, index.d.ts, styles.css + fonts,
                       # then checks the package with publint and attw
```

Requires Node 26 (see `.nvmrc`). Browser tests cover what jsdom can't: layout, stacking,
clipping and CSS transitions.

The toolchain is [Vite+](https://viteplus.dev) (`vp`). `npm install` sets up a pre-commit
hook that runs `vp check --fix` on staged files.

## Disclaimer

This is an unofficial, non-commercial fan project. _Final Fantasy VII_ is a trademark of Square Enix Holdings Co., Ltd. It is not affiliated with or endorsed by Square Enix.

## License

MIT. Ported from [materia-ui](https://github.com/bruceblay/materia-ui) by Bruce Blay (MIT).
