# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.2.0] - 2026-12-10

### Added

- Documentation for AI assistants, following [llmstxt.org](https://llmstxt.org):
  [`llms.txt`](https://joshwritescode.github.io/materia-vui/llms.txt), a Markdown page per
  component with usage, an API reference generated from the components' types, and an
  example, and [`llms-full.txt`](https://joshwritescode.github.io/materia-vui/llms-full.txt)
  with everything in one file.
- Descriptions for every component prop and named slot, shown in editor tooltips and in
  the generated API reference.

### Changed

- The package is now built with [tsdown](https://tsdown.dev) through
  [Vite+](https://viteplus.dev) (`vp pack`). Type declarations are bundled into a single
  `dist/index.d.ts`, and `dist/index.js` is no longer minified.
  Exports and `styles.css` are unchanged.

### Fixed

- Component types in TypeScript projects using `"moduleResolution": "node16"` or
  `"nodenext"`. The declarations imported `./components/*.vue` files, which those modes
  can't resolve, so components lost their prop types.

## [0.1.1] - 2026-12-09

### Fixed

- Toasts from `toaster.promise()` now close after their duration. Previously the
  success or error toast stayed on screen.
- `toaster.update()` now gives a toast the default duration and priority of its new
  type, keeping any duration or priority you set yourself.
- A toast dismissed while its promise is pending no longer reappears when the promise
  settles.
- `toaster.update(id, { duration })` and other updates that only set `duration`,
  `priority`, `data` or `onDismiss` are now applied as options, instead of replacing
  the title.
- A toast no longer closes while the pointer is on it after the pointer and focus
  both left and the pointer came back.
- The automatic cursor sound no longer replays when the pointer moves onto an item's
  icon or label, and plays again when the pointer leaves an item from one of them and
  comes back.
- `ResizablePanelGroup` now supports `v-model:split`: changing the bound value moves
  the panels. Previously only changes made by dragging or the keyboard were applied.
- `ResizablePanelGroup` drags now end when the browser cancels the pointer (common
  with touch), and no listeners are left behind if the component is removed
  mid-drag.
- `CommandList` keeps one enabled item reachable with Tab when items load after it
  mounts, are removed, or become disabled. Previously keyboard users could be left
  unable to Tab into the list.
- With `activation="automatic"`, clicking a `CommandItem` reports the selection once
  instead of twice.
- Popup enter and exit animations now wait for the longest transitioned property, so
  custom styles with different durations per property are no longer cut short.

## [0.1.0] - 2026-12-08

### Added

- Initial release: a Vue 3 port of [materia-ui](https://github.com/bruceblay/materia-ui),
  recreating the 1997 PlayStation *Final Fantasy VII* menu system with Vue 3,
  `<script setup>`, and TypeScript.
- Components:
  - Layout and display: `Window`, `Card`, `Banner`, `Badge`, `Alert`, `Avatar`,
    `Separator`, `Skeleton`, `Spinner`, `Table`, `DataTable`, `Chart`, `Gauge`,
    `Progress`, `StatTable`, `CharacterCard`, `Counter`, `Cursor`, `DialogBox`,
    and `ResizablePanelGroup`.
  - Forms: `Button`, `ButtonGroup`, `Input`, `InputGroup`, `InputOTP`, `Textarea`,
    `Label`, `Field`, `Checkbox`, `RadioGroup`, `Switch`, `Slider`, `Toggle`,
    `ToggleGroup`, `Select`, `Combobox`, `Calendar`, and `DatePicker`.
  - Navigation and menus: `Command` (`CommandList`), `Tabs`, `Accordion`,
    `Collapsible`, `Breadcrumb`, `Pagination`, `Menubar`, `NavigationMenu`,
    `DropdownMenu`, and `ContextMenu`.
  - Overlays: `Dialog`, `AlertDialog`, `Drawer` (also exported as `Sheet`),
    `Popover`, `HoverCard`, `Tooltip`, and `Toaster`.
- `v-model` support on all stateful components, with `default-*` props for
  uncontrolled use.
- Keyboard navigation, focus management, and ARIA semantics, built on
  [Reka UI](https://reka-ui.com) primitives.
- Menu sound effects through `SoundProvider`, `useSound()`, and `playSound()`.
- Imperative toasts through `createToaster()`, including `promise`, `update`,
  and `dismiss` helpers.
- Six window color themes through `data-mako-theme`, plus per-window custom
  colors through the `Window` `corners` prop, painted as a true four-corner
  gradient.
- A single bundled stylesheet (`@joshbrowndev/materia-vui/styles.css`) with
  pixel fonts.
- TypeScript type definitions for all components and helpers.

[unreleased]: https://github.com/joshwritescode/materia-vui/compare/v0.2.0...HEAD
[0.2.0]: https://github.com/joshwritescode/materia-vui/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/joshwritescode/materia-vui/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/joshwritescode/materia-vui/releases/tag/v0.1.0
