import { describe, expect, it, vi } from 'vite-plus/test';
import { screen, waitFor } from '@testing-library/vue';
import { nextTick, ref } from 'vue';
import { playSound } from '../../src/composables/sound';
import { mount } from './helpers';

vi.mock('../../src/composables/sound', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  playSound: vi.fn(),
}));

const SELECT = (attrs = '') => `
  <Select ${attrs}>
    <SelectTrigger aria-label="Arrange"><SelectValue placeholder="Choose" /></SelectTrigger>
    <SelectContent>
      <SelectItem value="field">Field</SelectItem>
      <SelectItem value="battle">Battle</SelectItem>
      <SelectItem value="long-range" disabled>Long Range</SelectItem>
    </SelectContent>
  </Select>`;

const trigger = () => screen.getByRole('combobox', { name: 'Arrange' });

describe('Select', () => {
  it('shows the placeholder until a value is chosen', () => {
    mount(SELECT());
    expect(trigger().textContent).toContain('Choose');
  });

  it('shows the default value without emitting', async () => {
    const onUpdate = vi.fn();
    mount(SELECT('default-value="battle" @update:model-value="onUpdate"'), () => ({ onUpdate }));
    // Reka reads option labels from a hidden copy of the list that mounts one tick later.
    await waitFor(() => expect(trigger().textContent).toContain('Battle'));
    expect(onUpdate).not.toHaveBeenCalled();
  });

  it('renders custom SelectValue content with the selected value', async () => {
    mount(`
      <Select default-value="battle">
        <SelectTrigger aria-label="Arrange">
          <SelectValue v-slot="{ modelValue }">Mode: {{ modelValue }}</SelectValue>
        </SelectTrigger>
        <SelectContent><SelectItem value="battle">Battle</SelectItem></SelectContent>
      </Select>`);
    expect(trigger().textContent).toContain('Mode: battle');
  });

  it('picks an option, emits its value, and plays the confirm sound', async () => {
    const onUpdate = vi.fn();
    const { user } = mount(SELECT('@update:model-value="onUpdate"'), () => ({ onUpdate }));
    await user.click(trigger());
    await user.click(await screen.findByRole('option', { name: 'Battle' }));

    expect(onUpdate).toHaveBeenCalledExactlyOnceWith('battle');
    expect(playSound).toHaveBeenCalledWith('confirm');
    await waitFor(() => expect(screen.queryByRole('option', { name: 'Battle' })).toBeNull());
    expect(trigger().textContent).toContain('Battle');
  });

  it('plays the cancel sound when closed without choosing', async () => {
    const { user } = mount(SELECT());
    await user.click(trigger());
    await screen.findByRole('option', { name: 'Field' });
    vi.mocked(playSound).mockClear();
    await user.keyboard('{Escape}');
    expect(playSound).toHaveBeenCalledExactlyOnceWith('cancel');
  });

  it('marks disabled options and does not select them', async () => {
    const onUpdate = vi.fn();
    const { user } = mount(SELECT('@update:model-value="onUpdate"'), () => ({ onUpdate }));
    await user.click(trigger());
    const option = await screen.findByRole('option', { name: 'Long Range' });
    expect(option.getAttribute('aria-disabled')).toBe('true');
    await user.click(option);
    expect(onUpdate).not.toHaveBeenCalled();
  });

  it('stays in sync with v-model in both directions', async () => {
    const value = ref('field');
    const { user } = mount(SELECT('v-model="value"'), () => ({ value }));
    await waitFor(() => expect(trigger().textContent).toContain('Field'));

    value.value = 'battle';
    await nextTick();
    expect(trigger().textContent).toContain('Battle');

    await user.click(trigger());
    await user.click(await screen.findByRole('option', { name: 'Field' }));
    expect(value.value).toBe('field');
  });

  it('cannot be opened when disabled', async () => {
    const { user } = mount(SELECT('disabled'));
    expect(trigger()).toHaveProperty('disabled', true);
    await user.click(trigger());
    expect(screen.queryByRole('option')).toBeNull();
  });
});
