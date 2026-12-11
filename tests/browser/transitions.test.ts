import { describe, expect, it } from 'vite-plus/test';
import { userEvent } from 'vite-plus/test/browser';
import { screen, waitFor } from '@testing-library/vue';
import { nextTick, ref } from 'vue';
import { mount } from './helpers';

const transitionEnd = (el: Element) =>
  new Promise<void>((resolve) => el.addEventListener('transitionend', () => resolve(), { once: true }));

describe('popup open and close transitions', () => {
  it('fades a Dialog in from its starting style', async () => {
    const open = ref(false);
    mount(
      `<Dialog v-model:open="open"><DialogContent><DialogTitle>Save</DialogTitle></DialogContent></Dialog>`,
      () => ({ open }),
    );
    open.value = true;
    await nextTick();
    const dialog = screen.getByRole('dialog');
    // Inserted in its starting style, then released so the CSS transition runs.
    expect(dialog.hasAttribute('data-starting-style')).toBe(true);
    expect(getComputedStyle(dialog).opacity).toBe('0');

    await transitionEnd(dialog);
    expect(dialog.hasAttribute('data-starting-style')).toBe(false);
    expect(getComputedStyle(dialog).opacity).toBe('1');
  });

  it('keeps a closing Dialog mounted until its exit transition finishes', async () => {
    const open = ref(true);
    mount(
      `<Dialog v-model:open="open"><DialogContent><DialogTitle>Save</DialogTitle></DialogContent></Dialog>`,
      () => ({ open }),
    );
    const dialog = await screen.findByRole('dialog');
    await waitFor(() => expect(dialog.hasAttribute('data-starting-style')).toBe(false));

    const started = performance.now();
    await userEvent.keyboard('{Escape}');
    expect(open.value).toBe(false);
    expect(dialog.isConnected).toBe(true);
    expect(dialog.hasAttribute('data-ending-style')).toBe(true);

    await waitFor(() => expect(dialog.isConnected).toBe(false));
    // The dialog's exit transition is 100ms.
    expect(performance.now() - started).toBeGreaterThanOrEqual(90);
  });

  it('runs the same enter and exit cycle for a Popover', async () => {
    mount(`
      <Popover>
        <PopoverTrigger>Materia</PopoverTrigger>
        <PopoverContent data-testid="pop">Fire</PopoverContent>
      </Popover>`);
    await userEvent.click(screen.getByRole('button', { name: 'Materia' }));
    const pop = await screen.findByTestId('pop');
    await waitFor(() => expect(pop.hasAttribute('data-starting-style')).toBe(false));
    expect(getComputedStyle(pop).transitionDuration).not.toBe('0s');

    await userEvent.keyboard('{Escape}');
    expect(pop.hasAttribute('data-ending-style')).toBe(true);
    await waitFor(() => expect(pop.isConnected).toBe(false));
  });

  it('waits for the longest property when transitions have different durations', async () => {
    mount(`
      <Popover>
        <PopoverTrigger>Materia</PopoverTrigger>
        <PopoverContent data-testid="pop" style="transition: opacity 100ms, transform 300ms">Fire</PopoverContent>
      </Popover>`);
    await userEvent.click(screen.getByRole('button', { name: 'Materia' }));
    const pop = await screen.findByTestId('pop');
    await waitFor(() => expect(pop.hasAttribute('data-starting-style')).toBe(false), { timeout: 1000 });
    // Let the 300ms enter transition finish before closing.
    await new Promise((resolve) => setTimeout(resolve, 350));

    const started = performance.now();
    await userEvent.keyboard('{Escape}');
    // Opacity finishes at 100ms; the popover must stay until transform finishes at 300ms.
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(pop.isConnected).toBe(true);

    await waitFor(() => expect(pop.isConnected).toBe(false), { timeout: 1000 });
    expect(performance.now() - started).toBeGreaterThanOrEqual(280);
  });

  it('removes content right away when there is no transition', async () => {
    const open = ref(true);
    mount(
      `<Dialog v-model:open="open">
        <DialogContent style="transition: none"><DialogTitle>Save</DialogTitle></DialogContent>
      </Dialog>`,
      () => ({ open }),
    );
    const dialog = await screen.findByRole('dialog');
    open.value = false;
    await nextTick();
    await nextTick();
    expect(dialog.isConnected).toBe(false);
  });
});
