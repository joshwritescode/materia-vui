import { afterEach, beforeEach, describe, expect, it, vi } from 'vite-plus/test';
import { cleanup, screen, waitFor } from '@testing-library/vue';
import { nextTick, ref } from 'vue';
import { playSound } from '../../src/composables/sound';
import { mount } from './helpers';

vi.mock('../../src/composables/sound', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  playSound: vi.fn(),
}));

// Fix "today" so the calendar always opens on the same month.
beforeEach(() => {
  vi.useFakeTimers({ now: new Date(2026, 5, 15, 12), shouldAdvanceTime: true, toFake: ['Date'] });
});
afterEach(() => {
  vi.useRealTimers();
});

const day = (y: number, m: number, d: number) => screen.getByRole('button', { name: new Date(y, m, d).toDateString() });
const trigger = () => document.querySelector<HTMLButtonElement>('button.mako-button')!;

describe('DatePicker', () => {
  it('shows the placeholder, or the formatted default date', () => {
    mount(`<DatePicker />`);
    expect(trigger().textContent?.trim()).toBe('Pick a date');

    cleanup();
    mount(`<DatePicker placeholder="Choose day" />`);
    expect(trigger().textContent?.trim()).toBe('Choose day');

    cleanup();
    mount(`<DatePicker :default-value="new Date(2026, 0, 2)" />`);
    expect(trigger().textContent?.trim()).toBe('Jan 2, 2026');
  });

  it('opens a calendar with the cursor sound, picks a day, emits it, and closes', async () => {
    const onUpdate = vi.fn();
    const { user } = mount(`<DatePicker @update:model-value="onUpdate" />`, () => ({ onUpdate }));
    await user.click(trigger());
    expect(playSound).toHaveBeenLastCalledWith('cursor');
    expect(await screen.findByRole('application', { name: 'June 2026' })).toBeTruthy();

    await user.click(day(2026, 5, 20));
    expect(onUpdate).toHaveBeenCalledOnce();
    expect((onUpdate.mock.calls[0][0] as Date).toDateString()).toBe(new Date(2026, 5, 20).toDateString());
    expect(trigger().textContent?.trim()).toBe('Jun 20, 2026');
    await waitFor(() => expect(screen.queryByRole('application')).toBeNull());
  });

  it('plays the cancel sound when closed without picking', async () => {
    const { user } = mount(`<DatePicker />`);
    await user.click(trigger());
    await screen.findByRole('application');
    await user.keyboard('{Escape}');
    expect(playSound).toHaveBeenLastCalledWith('cancel');
    await waitFor(() => expect(screen.queryByRole('application')).toBeNull());
  });

  it('uses a custom date format', () => {
    mount(`<DatePicker :default-value="new Date(2026, 0, 2)" :format-date="(d) => d.toISOString().slice(0, 10)" />`);
    expect(trigger().textContent?.trim()).toBe(new Date(2026, 0, 2).toISOString().slice(0, 10));
  });

  it('disables days rejected by disabledDate', async () => {
    const onUpdate = vi.fn();
    const { user } = mount(
      `<DatePicker :disabled-date="(d) => d.getDay() === 0" @update:model-value="onUpdate" />`,
      () => ({ onUpdate }),
    );
    await user.click(trigger());
    await screen.findByRole('application');
    // June 21, 2026 is a Sunday.
    expect(day(2026, 5, 21)).toHaveProperty('disabled', true);
    expect(day(2026, 5, 22)).toHaveProperty('disabled', false);
    await user.click(day(2026, 5, 21));
    expect(onUpdate).not.toHaveBeenCalled();
  });

  it('follows v-model', async () => {
    const date = ref<Date | null>(new Date(2026, 2, 3));
    const { user } = mount(`<DatePicker v-model="date" />`, () => ({ date }));
    expect(trigger().textContent?.trim()).toBe('Mar 3, 2026');
    date.value = new Date(2026, 3, 4);
    await nextTick();
    expect(trigger().textContent?.trim()).toBe('Apr 4, 2026');

    await user.click(trigger());
    await screen.findByRole('application', { name: 'April 2026' });
    await user.click(day(2026, 3, 10));
    expect(date.value?.toDateString()).toBe(new Date(2026, 3, 10).toDateString());
  });
});
