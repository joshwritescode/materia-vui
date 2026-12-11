import { afterEach, beforeEach, describe, expect, it, vi } from 'vite-plus/test';
import { flushPromises, mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import App from '../playground/src/App.vue';
import { DOCS } from '../playground/src/registry';
import { STORAGE_KEY } from '../playground/src/theme';

async function openTab(wrapper: ReturnType<typeof mount>, name: string) {
  const tab = wrapper.findAll('[role="tab"]').find((t) => t.text() === name)!;
  await tab.trigger('mousedown', { button: 0 });
  await tab.trigger('focus');
  await flushPromises();
  const panel = wrapper.findAll('[role="tabpanel"]').find((p) => p.isVisible() && p.find('.docs-code').exists())!;
  return {
    filename: panel.find('.docs-code-filename').text(),
    code: panel.find('.docs-code').text(),
  };
}

describe('playground component explorer', () => {
  let warn: ReturnType<typeof vi.spyOn>;
  let error: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState(null, '', '/');
    warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    error = vi.spyOn(console, 'error').mockImplementation(() => {});
  });
  afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = '';
  });

  const messages = () => [...warn.mock.calls, ...error.mock.calls].map((c) => String(c[0]));

  it('lists every component and renders each demo without Vue warnings', async () => {
    const wrapper = mount(App, { attachTo: document.body });
    const items = wrapper.findAll('.docs-nav-item');
    expect(items.map((i) => i.text())).toEqual(DOCS.map((d) => d.name));
    expect(DOCS).toHaveLength(55);

    for (const [i, doc] of DOCS.entries()) {
      await items[i].trigger('click');
      await vi.waitFor(async () => {
        await flushPromises();
        expect(wrapper.find('.docs-stage').element.children.length).toBeGreaterThan(0);
      });
      expect(wrapper.find('.docs-title').text()).toBe(doc.name);
      // The first entry is already active on load, so clicking it doesn't touch the URL.
      expect(new URLSearchParams(window.location.search).get('c')).toBe(i > 0 ? doc.id : null);
      expect(messages(), `while rendering ${doc.name}`).toEqual([]);
    }
    wrapper.unmount();
    // Renders all 45 demos one after another: about 4s on CI with coverage, so the
    // default 5s timeout made it flaky.
  }, 20_000);

  it('shows the demo source on the Code tab and the short snippet on Getting Started', async () => {
    window.history.replaceState(null, '', '/?c=slider');
    const wrapper = mount(App, { attachTo: document.body });
    expect(wrapper.find('.docs-title').text()).toBe('Slider');
    expect(wrapper.findAll('[role="tab"]').map((t) => t.text())).toEqual(['Preview', 'Code', 'Getting Started']);

    const code = await vi.waitFor(async () => {
      const result = await openTab(wrapper, 'Code');
      expect(result.code).not.toBe('');
      return result;
    });
    expect(code.filename).toBe('SliderDemo.vue');
    expect(code.code).toContain("from '@joshbrowndev/materia-vui'");
    expect(code.code).toContain('v-model="battleSpeed"');

    const start = await openTab(wrapper, 'Getting Started');
    expect(start.filename).toBe('SliderExample.vue');
    expect(start.code).toContain('v-model="speed"');
    expect(start.code).not.toContain('battleSpeed');
    wrapper.unmount();
  });

  it('has demo sources that are ready to copy', async () => {
    for (const doc of DOCS) {
      const source = await doc.loadSource();
      expect(source, doc.file).toMatch(/^<script setup lang="ts">/);
      expect(source, doc.file).toContain("from '@joshbrowndev/materia-vui'");
      // Playground-only styles wouldn't exist in someone else's app.
      expect(source, doc.file).not.toMatch(/docs-/);
    }
  });

  it('writes Getting Started snippets in the project code style', () => {
    for (const doc of DOCS) {
      // Snippets are strings, so the formatter can't enforce semicolons in them.
      const script = doc.gettingStarted.match(/<script setup lang="ts">\n([\s\S]*?)<\/script>/)![1];
      const statements = script.split('\n').filter((line) => line.trim());
      expect(statements.length, doc.id).toBeGreaterThan(0);
      // Lines ending in { or , continue a multi-line import.
      for (const line of statements) expect(line, doc.id).toMatch(/[;,{]$/);
    }
  });

  it('applies and persists window corner colors from the theme select', async () => {
    const wrapper = mount(App, { attachTo: document.body });
    const root = document.documentElement.style;
    expect(root.getPropertyValue('--mako-win-tl')).toBe('#0000b0');

    const vm = wrapper.findComponent({ name: 'Select' });
    vm.vm.$emit('update:modelValue', 'crimson');
    await nextTick();
    expect(root.getPropertyValue('--mako-win-tl')).toBe('#941628');
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY)!).tl).toEqual({ r: 148, g: 22, b: 40 });
    wrapper.unmount();
  });

  it('filters components in the Ctrl+K search dialog', async () => {
    const wrapper = mount(App, { attachTo: document.body });
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }));
    await flushPromises();
    const input = document.querySelector<HTMLInputElement>('input[aria-label="Search components"]')!;
    expect(input).toBeTruthy();
    input.value = 'menu';
    input.dispatchEvent(new Event('input'));
    await flushPromises();
    const results = [...document.querySelectorAll('.docs-search-results .mako-list-item')].map((e) =>
      e.textContent?.trim(),
    );
    // Name matches first, then description matches.
    expect(results.slice(0, 4)).toEqual(['Context Menu', 'Dropdown Menu', 'Menubar', 'Navigation Menu']);
    expect(results).not.toContain('Badge');
    wrapper.unmount();
  });
});
