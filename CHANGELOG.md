# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Fixed

- `Dialog`, `AlertDialog` and `Drawer` now animate in when opened. Previously only
  their close animation ran.
- `Popover`, `Tooltip`, `HoverCard` and `DatePicker` now animate in and out.
  Previously they appeared and disappeared instantly.
- `SelectValue` now renders its default slot, so custom content for the selected
  value is no longer ignored.

## [0.1.0] - 2026-12-07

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

[unreleased]: https://github.com/joshwritescode/materia-vui/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/joshwritescode/materia-vui/releases/tag/v0.1.0
