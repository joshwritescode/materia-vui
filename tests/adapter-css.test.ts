/// <reference types="node" />
import { describe, expect, it } from 'vite-plus/test';
import { fireEvent, render, screen } from '@testing-library/vue';
import userEvent from '@testing-library/user-event';
import { defineComponent } from 'vue';
import * as Mako from '../src';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const adapterCss = readFileSync(resolve(process.cwd(), 'src/styles/vue-adapter.css'), 'utf8');

// Reka's list viewports set an inline overflow that clips the hand cursor; vue-adapter.css
// overrides it with !important. jsdom ignores !important over inline styles, so these tests
// check that the override exists and that its selectors still match the elements Reka renders.
const COMBOBOX_VIEWPORT = '.mako-combobox-list[data-reka-combobox-viewport]';
const SELECT_VIEWPORT = '.mako-select-content [data-reka-select-viewport]';

const mount = (template: string) => render(defineComponent({ components: { ...Mako } as never, template }));

describe('vue-adapter.css hand-cursor overflow fix', () => {
  it('declares overflow: visible !important for both viewports', () => {
    const rule = adapterCss.match(/([^{}]*)\{\s*overflow:\s*visible\s*!important;?\s*\}/);
    expect(rule).toBeTruthy();
    const selectors = rule![1]
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .split(',')
      .map((s: string) => s.trim());
    expect(selectors).toEqual([COMBOBOX_VIEWPORT, SELECT_VIEWPORT]);
  });

  it('matches the Combobox list viewport', async () => {
    mount(`
      <Combobox default-value="Fire">
        <ComboboxInput placeholder="Search" />
        <ComboboxContent>
          <ComboboxItem value="Fire">Fire</ComboboxItem>
          <ComboboxItem value="Ice">Ice</ComboboxItem>
        </ComboboxContent>
      </Combobox>`);
    await userEvent.setup().click(screen.getByPlaceholderText('Search'));
    await screen.findByRole('option', { name: 'Ice' });
    const viewport = document.querySelector(COMBOBOX_VIEWPORT);
    expect(viewport).toBeTruthy();
    expect(viewport!.contains(screen.getByRole('option', { name: 'Ice' }))).toBe(true);
  });

  it('matches the Select list viewport', async () => {
    mount(`
      <Select default-value="field">
        <SelectTrigger aria-label="Arrange"><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectItem value="field">Field</SelectItem>
          <SelectItem value="battle">Battle</SelectItem>
        </SelectContent>
      </Select>`);
    await userEvent.setup().click(screen.getByRole('combobox', { name: 'Arrange' }));
    await screen.findByRole('option', { name: 'Battle' });
    const viewport = document.querySelector(SELECT_VIEWPORT);
    expect(viewport).toBeTruthy();
    expect(viewport!.contains(screen.getByRole('option', { name: 'Battle' }))).toBe(true);
  });
});

describe('vue-adapter.css open NavigationMenu stacking fix', () => {
  const LIFT = '.mako-window:has(.mako-navmenu-panel)';

  it('declares the lift rule', () => {
    expect(adapterCss).toMatch(/\.mako-window:has\(\.mako-navmenu-panel\)\s*\{\s*z-index:\s*60;?\s*\}/);
  });

  it('lifts the menu window and any window containing it only while the panel is open', async () => {
    mount(`
      <Window data-testid="outer">
        <NavigationMenu>
          <NavigationMenuItem value="party">
            <NavigationMenuTrigger>Party</NavigationMenuTrigger>
            <NavigationMenuContent><NavigationMenuLink href="#status">Status</NavigationMenuLink></NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenu>
      </Window>`);
    expect(document.querySelectorAll(LIFT)).toHaveLength(0);

    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'Party' }));
    await screen.findByRole('link', { name: 'Status' });
    const lifted = [...document.querySelectorAll(LIFT)];
    expect(lifted).toEqual([screen.getByTestId('outer'), screen.getByRole('navigation')]);

    await user.keyboard('{Escape}');
    expect(document.querySelectorAll(LIFT)).toHaveLength(0);
  });
});

describe('textarea ruled lines', () => {
  it('shifts the lines by the scroll offset and matches line-height to the 36px rule spacing', () => {
    const rule = adapterCss.match(/\.mako-textarea\s*\{([^}]*)\}/);
    expect(rule).toBeTruthy();
    expect(rule![1]).toContain('background-position: 0 calc(-1 * var(--mako-textarea-scroll, 0px));');
    // One line per background tile, so repeats stay on the 36px grid when shifted.
    expect(rule![1]).toContain('background-size: 100% 36px;');
    expect(rule![1]).toMatch(/line-height:\s*36px/);
    // Chrome ignores it on textareas, and it would double the shift where supported.
    expect(rule![1]).not.toMatch(/background-attachment/);
  });

  it('exposes the scroll offset on the element as it scrolls', async () => {
    mount(`<Textarea aria-label="Note" default-value="a" />`);
    const el = screen.getByRole('textbox', { name: 'Note' });
    expect(el.style.getPropertyValue('--mako-textarea-scroll')).toBe('');
    el.scrollTop = 72;
    await fireEvent.scroll(el);
    expect(el.style.getPropertyValue('--mako-textarea-scroll')).toBe('72px');
    el.scrollTop = 0;
    await fireEvent.scroll(el);
    expect(el.style.getPropertyValue('--mako-textarea-scroll')).toBe('0px');
  });
});
