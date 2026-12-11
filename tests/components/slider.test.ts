import { describe, expect, it, vi } from 'vite-plus/test';
import { cleanup, screen } from '@testing-library/vue';
import { nextTick, ref } from 'vue';
import { playSound } from '../../src/composables/sound';
import { mount } from './helpers';

vi.mock('../../src/composables/sound', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  playSound: vi.fn(),
}));

const thumb = () => screen.getByRole('slider', { name: 'Battle speed' });
// Reka renders the thumb a tick after mounting.
const ready = () => screen.findByRole('slider', { name: 'Battle speed' });
const valueNow = () => Number(thumb().getAttribute('aria-valuenow'));

describe('Slider', () => {
  it('defaults to 50 on a 0 to 100 range', async () => {
    mount(`<Slider aria-label="Battle speed" />`);
    await ready();
    expect(valueNow()).toBe(50);
    expect(thumb().getAttribute('aria-valuemin')).toBe('0');
    expect(thumb().getAttribute('aria-valuemax')).toBe('100');
  });

  it('steps with the arrow keys, emits, and plays the cursor sound', async () => {
    const onUpdate = vi.fn();
    const { user } = mount(`<Slider aria-label="Battle speed" :step="5" @update:model-value="onUpdate" />`, () => ({
      onUpdate,
    }));
    (await ready()).focus();
    await user.keyboard('{ArrowRight}');
    expect(valueNow()).toBe(55);
    expect(onUpdate).toHaveBeenLastCalledWith(55);
    expect(playSound).toHaveBeenLastCalledWith('cursor');

    await user.keyboard('{ArrowLeft}{ArrowLeft}');
    expect(valueNow()).toBe(45);
    expect(onUpdate).toHaveBeenLastCalledWith(45);
  });

  it('jumps to the ends with Home and End, and stays within min and max', async () => {
    const onUpdate = vi.fn();
    const { user } = mount(
      `<Slider aria-label="Battle speed" :min="10" :max="20" :default-value="15" @update:model-value="onUpdate" />`,
      () => ({ onUpdate }),
    );
    (await ready()).focus();
    await user.keyboard('{End}');
    expect(valueNow()).toBe(20);
    onUpdate.mockClear();
    await user.keyboard('{ArrowRight}');
    expect(valueNow()).toBe(20);
    // Pushing past the end isn't a change, so nothing is emitted.
    expect(onUpdate).not.toHaveBeenCalled();

    await user.keyboard('{Home}');
    expect(valueNow()).toBe(10);
  });

  it('follows v-model in both directions', async () => {
    const speed = ref(30);
    const { user } = mount(`<Slider aria-label="Battle speed" v-model="speed" />`, () => ({ speed }));
    await ready();
    expect(valueNow()).toBe(30);
    speed.value = 70;
    await nextTick();
    expect(valueNow()).toBe(70);
    (await ready()).focus();
    await user.keyboard('{ArrowRight}');
    expect(speed.value).toBe(71);
  });

  it('shows end labels from props or slots', () => {
    mount(`<Slider aria-label="Battle speed" min-label="Fast" max-label="Slow" />`);
    expect(screen.getByText('Fast')).toBeTruthy();
    expect(screen.getByText('Slow')).toBeTruthy();

    cleanup();
    mount(
      `<Slider aria-label="Battle speed"><template #min><b>Min</b></template><template #max><b>Max</b></template></Slider>`,
    );
    expect(screen.getByText('Min').tagName).toBe('B');
    expect(screen.getByText('Max').tagName).toBe('B');
  });

  it('renders no end labels when none are given', () => {
    const { container } = mount(`<Slider aria-label="Battle speed" />`);
    expect(container.querySelectorAll('.mako-slider > span:not(.mako-slider-control)')).toHaveLength(0);
  });

  it('ignores the keyboard when disabled', async () => {
    const onUpdate = vi.fn();
    const { user } = mount(`<Slider aria-label="Battle speed" disabled @update:model-value="onUpdate" />`, () => ({
      onUpdate,
    }));
    (await ready()).focus();
    await user.keyboard('{ArrowRight}');
    expect(valueNow()).toBe(50);
    expect(onUpdate).not.toHaveBeenCalled();
  });
});
