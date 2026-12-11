import { describe, expect, it, vi } from 'vite-plus/test';
import { screen, waitFor } from '@testing-library/vue';
import { ref } from 'vue';
import { mount } from './helpers';

type Item = { value: string; label: string; disabled?: boolean };

const LIST = (attrs = '') => `
  <CommandList aria-label="Items" ${attrs}>
    <CommandItem v-for="i in items" :key="i.value" :value="i.value" :disabled="i.disabled">{{ i.label }}</CommandItem>
  </CommandList>`;

const option = (name: string) => screen.getByRole('option', { name });
/** The options keyboard users can Tab to. */
const tabStops = () => screen.queryAllByRole('option').filter((el) => el.tabIndex === 0);

describe('CommandList roving tab stop', () => {
  it('lets keyboard users Tab into items that load after mount', async () => {
    const items = ref<Item[]>([]);
    const { user } = mount(LIST(), () => ({ items }));
    expect(tabStops()).toEqual([]);

    items.value = [
      { value: 'potion', label: 'Potion' },
      { value: 'ether', label: 'Ether' },
    ];
    await waitFor(() => expect(tabStops()).toEqual([option('Potion')]));
    await user.tab();
    expect(document.activeElement).toBe(option('Potion'));
  });

  it('moves the tab stop off an item that becomes disabled', async () => {
    const items = ref<Item[]>([
      { value: 'potion', label: 'Potion' },
      { value: 'ether', label: 'Ether' },
    ]);
    mount(LIST(), () => ({ items }));
    await waitFor(() => expect(tabStops()).toEqual([option('Potion')]));

    items.value[0].disabled = true;
    await waitFor(() => expect(tabStops()).toEqual([option('Ether')]));
  });

  it('falls back to the first enabled item when the selected one is removed', async () => {
    const items = ref<Item[]>([
      { value: 'potion', label: 'Potion' },
      { value: 'ether', label: 'Ether' },
    ]);
    mount(LIST('default-value="ether"'), () => ({ items }));
    await waitFor(() => expect(tabStops()).toEqual([option('Ether')]));

    items.value = items.value.filter((i) => i.value !== 'ether');
    await waitFor(() => expect(tabStops()).toEqual([option('Potion')]));
  });
});

describe('CommandList selection', () => {
  it('reports a click once with automatic activation', async () => {
    const items = ref<Item[]>([
      { value: 'potion', label: 'Potion' },
      { value: 'ether', label: 'Ether' },
    ]);
    const onChange = vi.fn();
    const { user } = mount(LIST('activation="automatic" @update:model-value="onChange"'), () => ({ items, onChange }));

    await user.click(option('Ether'));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith('ether');
  });

  it('still reports a click on the already-selected item with manual activation', async () => {
    const items = ref<Item[]>([{ value: 'potion', label: 'Potion' }]);
    const onChange = vi.fn();
    const { user } = mount(LIST('default-value="potion" @update:model-value="onChange"'), () => ({ items, onChange }));

    await user.click(option('Potion'));
    expect(onChange).toHaveBeenCalledWith('potion');
  });
});
