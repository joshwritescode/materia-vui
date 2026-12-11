import { describe, expect, it, vi } from 'vite-plus/test';
import { cleanup, screen, waitFor } from '@testing-library/vue';
import { nextTick, ref } from 'vue';
import { mount } from './helpers';

const TOOLTIP = (attrs = '', contentAttrs = '') => `
  <Tooltip ${attrs}>
    <TooltipTrigger as-child><Button>Cure3</Button></TooltipTrigger>
    <TooltipContent ${contentAttrs}>Restores HP to all allies</TooltipContent>
  </Tooltip>`;

const tooltip = () => screen.queryByRole('tooltip');

describe('Tooltip', () => {
  it('is hidden until the trigger is focused, and opens on focus', async () => {
    const { user } = mount(TOOLTIP());
    expect(tooltip()).toBeNull();
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Cure3' }));
    await waitFor(() => expect(tooltip()?.textContent).toContain('Restores HP to all allies'));
  });

  it('opens after the hover delay', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    try {
      const { user } = mount(TOOLTIP(':delay-duration="300"'));
      await user.hover(screen.getByRole('button', { name: 'Cure3' }));
      expect(tooltip()).toBeNull();
      await vi.advanceTimersByTimeAsync(350);
      await waitFor(() => expect(tooltip()).not.toBeNull());
    } finally {
      vi.useRealTimers();
    }
  });

  it('closes on Escape and emits update:open', async () => {
    const onOpen = vi.fn();
    const { user } = mount(TOOLTIP('@update:open="onOpen"'), () => ({ onOpen }));
    await user.tab();
    await waitFor(() => expect(tooltip()).not.toBeNull());
    expect(onOpen).toHaveBeenLastCalledWith(true);

    await user.keyboard('{Escape}');
    await waitFor(() => expect(tooltip()).toBeNull());
    expect(onOpen).toHaveBeenLastCalledWith(false);
  });

  it('can start open, and follows the open prop', async () => {
    mount(TOOLTIP('default-open'));
    await waitFor(() => expect(tooltip()).not.toBeNull());

    cleanup();
    const open = ref(false);
    mount(TOOLTIP('v-model:open="open"'), () => ({ open }));
    expect(tooltip()).toBeNull();
    open.value = true;
    await nextTick();
    await waitFor(() => expect(tooltip()).not.toBeNull());
    open.value = false;
    await waitFor(() => expect(tooltip()).toBeNull());
  });

  it('places the content on the requested side and passes attributes through', async () => {
    mount(TOOLTIP('default-open', 'side="bottom" data-testid="tip"'));
    const content = await screen.findByTestId('tip');
    expect(content.getAttribute('data-side')).toBe('bottom');
    expect(content.className).toContain('mako-tooltip-content');
  });
});
