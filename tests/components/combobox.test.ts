import { describe, expect, it, vi } from 'vite-plus/test';
import { screen, waitFor } from '@testing-library/vue';
import { ref } from 'vue';
import { playSound } from '../../src/composables/sound';
import { mount } from './helpers';

vi.mock('../../src/composables/sound', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  playSound: vi.fn(),
}));

const COMBOBOX = (attrs = '') => `
  <Combobox ${attrs}>
    <ComboboxLabel>Equip Materia</ComboboxLabel>
    <ComboboxInput placeholder="Search Materia..." />
    <ComboboxContent empty-text="No materia.">
      <ComboboxItem value="Fire">Fire</ComboboxItem>
      <ComboboxItem value="Ice">Ice</ComboboxItem>
      <ComboboxItem value="Bolt">Bolt</ComboboxItem>
      <ComboboxItem value="Bahamut" disabled>Bahamut</ComboboxItem>
    </ComboboxContent>
  </Combobox>`;

const input = () => screen.getByPlaceholderText('Search Materia...');
// Reka also gives the empty message role="option", so count only real items.
const optionNames = () =>
  [...document.querySelectorAll('[role="option"].mako-combobox-item')].map((o) => o.textContent?.trim());

describe('Combobox', () => {
  it('labels the input with ComboboxLabel', () => {
    mount(COMBOBOX());
    expect(screen.getByLabelText('Equip Materia')).toBe(input());
  });

  it('opens on click and lists every option', async () => {
    const { user } = mount(COMBOBOX());
    await user.click(input());
    await screen.findByRole('option', { name: 'Fire' });
    expect(optionNames()).toEqual(['Fire', 'Ice', 'Bolt', 'Bahamut']);
  });

  it('filters options as you type and shows the empty text when nothing matches', async () => {
    const { user } = mount(COMBOBOX());
    await user.click(input());
    await user.type(input(), 'i');
    await waitFor(() => expect(optionNames()).toEqual(['Fire', 'Ice']));

    await user.type(input(), 'zz');
    await waitFor(() => expect(optionNames()).toEqual([]));
    expect(screen.getByText('No materia.')).toBeTruthy();
  });

  it('selects with the keyboard, emits the value, and plays the confirm sound', async () => {
    const onUpdate = vi.fn();
    const { user } = mount(COMBOBOX('@update:model-value="onUpdate"'), () => ({ onUpdate }));
    await user.click(input());
    await user.type(input(), 'bo');
    await waitFor(() => expect(optionNames()).toEqual(['Bolt']));
    await user.keyboard('{ArrowDown}{Enter}');

    expect(onUpdate).toHaveBeenCalledExactlyOnceWith('Bolt');
    expect(playSound).toHaveBeenCalledWith('confirm');
    expect(input()).toHaveProperty('value', 'Bolt');
  });

  it('does not select disabled options', async () => {
    const onUpdate = vi.fn();
    const { user } = mount(COMBOBOX('@update:model-value="onUpdate"'), () => ({ onUpdate }));
    await user.click(input());
    const option = await screen.findByRole('option', { name: 'Bahamut' });
    expect(option.getAttribute('aria-disabled')).toBe('true');
    await user.click(option);
    expect(onUpdate).not.toHaveBeenCalled();
  });

  it('updates v-model when an option is clicked', async () => {
    const value = ref('Fire');
    const { user } = mount(COMBOBOX('v-model="value"'), () => ({ value }));
    expect(input()).toHaveProperty('value', 'Fire');
    await user.click(input());
    await user.click(await screen.findByRole('option', { name: 'Ice' }));
    expect(value.value).toBe('Ice');
  });

  it('cannot be used when disabled', async () => {
    const { user } = mount(COMBOBOX('disabled'));
    expect(input()).toHaveProperty('disabled', true);
    await user.click(input());
    expect(screen.queryByRole('option')).toBeNull();
  });
});
