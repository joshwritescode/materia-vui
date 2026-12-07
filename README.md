# materia-vui

A Vue 3 port of [materia-ui](https://github.com/bruceblay/materia-ui): a component library that recreates the 1997 PlayStation *Final Fantasy VII* menu system. It includes the same 45 components, pixel fonts, sprites, 6 window color themes and Web Audio menu sound effects, rebuilt with Vue 3, the Composition API (`<script setup>`), TypeScript and Vite.

- **Styling** comes unchanged from the framework-free [`@bruceblay/materia-ui-css`](https://www.npmjs.com/package/@bruceblay/materia-ui-css) package. A small adapter stylesheet adds the few layout rules that the React version gets from its headless library.
- **Accessibility primitives** (focus trapping, keyboard navigation, popper positioning) come from [Reka UI](https://reka-ui.com). The React version uses `@ui-sdk/react`, which has no Vue adapter.

## Install

```bash
npm install materia-vui
```

`vue` (^3.5) is a peer dependency.

## Quick start

```ts
// main.ts
import { createApp } from 'vue'
import 'materia-vui/styles.css'
import App from './App.vue'

createApp(App).mount('#app')
```

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SoundProvider, Window, Button, Command, CommandItem } from 'materia-vui'

const choice = ref<string | null>('item')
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

## Differences from the React API

Component and export names match the React package (including the `Command` and `Sheet*` aliases). Props and events follow Vue conventions:

| React | Vue |
| --- | --- |
| `value` / `defaultValue` / `onValueChange` | `v-model` (`modelValue`) / `default-value` / `@update:model-value` |
| `checked` / `defaultChecked` / `onCheckedChange` (Checkbox, Switch) | `v-model` / `default-value` |
| `pressed` / `defaultPressed` / `onPressedChange` (Toggle) | `v-model` / `default-value` |
| `open` / `defaultOpen` / `onOpenChange` | `v-model:open` / `default-open` / `@update:open` |
| `page` / `defaultPage` / `onPageChange` (Pagination) | `v-model:page` / `default-page` |
| `selected` / `onSelect` (Calendar) | `v-model` / `@select` |
| `onAction` (DropdownMenu, ContextMenu, MenubarMenu) | `@action` |
| `onHighlight` (Command) | `@highlight` |
| `onComplete` (InputOTP) | `@complete` |
| `className`, `style`, `htmlFor` | `class`, `style`, `for` |
| `render={<a/>}` on triggers | `as-child` with the element in the default slot |
| ReactNode props (`label`, `icon`, `quantity`, `portrait`, `offLabel`…) | a string prop **or** a slot of the same name (`#label`, `#icon`, …) |
| `DataTableColumn.render` | still supported, or use the `#cell-<key>="{ row }"` scoped slot |
| `ResizablePanelGroup` with two children | two children in the default slot, or the `#first` / `#second` slots |

`useSound()` returns a **reactive** object, so read `sound.enabled` directly instead of destructuring it.

## Toasts

```ts
import { createToaster } from 'materia-vui'

const toaster = createToaster()
toaster('Received "Sniper CR" !', { description: 'Added to inventory.' })
toaster('Saved to FILE 01', { action: { label: 'OK', onAction: () => {} } })
toaster.promise(save(), { loading: 'Saving...', success: 'Saved!' })
```

```vue
<Toaster :toaster="toaster" />
```

## Themes

Set `data-mako-theme` on `<html>` to `mako`, `crimson`, `amethyst`, `midnight` or `gold` (unset gives Classic Blue), or pass custom corners to any window with `<Window :corners="['#400080', '#200060', '#100040', '#000010']">`.

## Development

```bash
npm install
npm run dev        # playground at http://localhost:5173 (uses library source)
npm test           # vitest + @testing-library/vue
npm run typecheck  # vue-tsc
npm run build      # dist/index.js, .d.ts files, dist/styles.css + fonts
```

Requires Node 20.17+.

## Disclaimer

This is an unofficial, non-commercial fan project. *Final Fantasy VII* is a trademark of Square Enix Holdings Co., Ltd. It is not affiliated with or endorsed by Square Enix.

## License

MIT. Ported from [materia-ui](https://github.com/bruceblay/materia-ui) by Bruce Blay (MIT).
