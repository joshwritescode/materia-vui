import { describe, expect, it, vi } from 'vite-plus/test';
import { cleanup, screen } from '@testing-library/vue';
import { nextTick, ref } from 'vue';
import { playSound } from '../../src/composables/sound';
import { mount } from './helpers';

vi.mock('../../src/composables/sound', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  playSound: vi.fn(),
}));

const button = (name: string) => screen.getByRole('button', { name });
const isPressed = (name: string) => button(name).hasAttribute('data-pressed');

describe('Toggle', () => {
  it('toggles on and off with matching sounds and emits', async () => {
    const onUpdate = vi.fn();
    const { user } = mount(`<Toggle @update:model-value="onUpdate">Auto</Toggle>`, () => ({ onUpdate }));
    expect(isPressed('Auto')).toBe(false);
    expect(button('Auto').getAttribute('aria-pressed')).toBe('false');

    await user.click(button('Auto'));
    expect(isPressed('Auto')).toBe(true);
    expect(button('Auto').getAttribute('aria-pressed')).toBe('true');
    expect(onUpdate).toHaveBeenLastCalledWith(true);
    expect(playSound).toHaveBeenLastCalledWith('toggleOn');

    await user.click(button('Auto'));
    expect(isPressed('Auto')).toBe(false);
    expect(onUpdate).toHaveBeenLastCalledWith(false);
    expect(playSound).toHaveBeenLastCalledWith('toggleOff');
  });

  it('starts pressed with default-value', () => {
    mount(`<Toggle default-value>Auto</Toggle>`);
    expect(isPressed('Auto')).toBe(true);
  });

  it('follows v-model in both directions', async () => {
    const on = ref(false);
    const { user } = mount(`<Toggle v-model="on">Auto</Toggle>`, () => ({ on }));
    on.value = true;
    await nextTick();
    expect(isPressed('Auto')).toBe(true);
    await user.click(button('Auto'));
    expect(on.value).toBe(false);
  });

  it('cannot be pressed when disabled', async () => {
    const onUpdate = vi.fn();
    const { user } = mount(`<Toggle disabled @update:model-value="onUpdate">Auto</Toggle>`, () => ({ onUpdate }));
    await user.click(button('Auto'));
    expect(isPressed('Auto')).toBe(false);
    expect(onUpdate).not.toHaveBeenCalled();
  });
});

const GROUP = (attrs = '') => `
  <ToggleGroup ${attrs}>
    <Toggle value="fire">Fire</Toggle>
    <Toggle value="ice">Ice</Toggle>
    <Toggle value="bolt" disabled>Bolt</Toggle>
  </ToggleGroup>`;

describe('ToggleGroup', () => {
  it('presses one item at a time by default', async () => {
    const onUpdate = vi.fn();
    const { user } = mount(GROUP('@update:model-value="onUpdate"'), () => ({ onUpdate }));
    await user.click(button('Fire'));
    expect(isPressed('Fire')).toBe(true);
    expect(onUpdate).toHaveBeenLastCalledWith(['fire']);
    expect(playSound).toHaveBeenLastCalledWith('toggleOn');

    await user.click(button('Ice'));
    expect([isPressed('Fire'), isPressed('Ice')]).toEqual([false, true]);
    expect(onUpdate).toHaveBeenLastCalledWith(['ice']);

    await user.click(button('Ice'));
    expect(isPressed('Ice')).toBe(false);
    expect(onUpdate).toHaveBeenLastCalledWith([]);
    expect(playSound).toHaveBeenLastCalledWith('toggleOff');
  });

  it('presses several items in multiple mode', async () => {
    const onUpdate = vi.fn();
    const { user } = mount(GROUP('multiple @update:model-value="onUpdate"'), () => ({ onUpdate }));
    await user.click(button('Fire'));
    await user.click(button('Ice'));
    expect([isPressed('Fire'), isPressed('Ice')]).toEqual([true, true]);
    expect(onUpdate).toHaveBeenLastCalledWith(['fire', 'ice']);
  });

  it('starts from default-value and follows v-model', async () => {
    const value = ref(['ice']);
    const { user } = mount(GROUP('v-model="value"'), () => ({ value }));
    expect(isPressed('Ice')).toBe(true);
    value.value = ['fire'];
    await nextTick();
    expect([isPressed('Fire'), isPressed('Ice')]).toEqual([true, false]);
    await user.click(button('Ice'));
    expect(value.value).toEqual(['ice']);
  });

  it('skips disabled items and can be disabled as a whole', async () => {
    const { user } = mount(GROUP());
    await user.click(button('Bolt'));
    expect(isPressed('Bolt')).toBe(false);

    cleanup();
    const second = mount(GROUP('disabled'));
    await second.user.click(button('Fire'));
    expect(isPressed('Fire')).toBe(false);
  });
});
