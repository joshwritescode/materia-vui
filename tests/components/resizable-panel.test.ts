import { afterEach, beforeEach, describe, expect, it, vi } from 'vite-plus/test';
import { fireEvent, screen } from '@testing-library/vue';
import { nextTick, ref } from 'vue';
import { mount } from './helpers';

const PANELS = (attrs: string) => `
  <ResizablePanelGroup ${attrs}>
    <template #first><p>Party</p></template>
    <template #second><p>Reserve</p></template>
  </ResizablePanelGroup>`;

const handle = () => screen.getByRole('separator');
const firstPanel = () => screen.getByText('Party').parentElement!;

/** Dispatch a pointer event with coordinates (jsdom has no PointerEvent). */
function pointer(type: string, target: EventTarget, clientX = 0) {
  target.dispatchEvent(new MouseEvent(type, { bubbles: true, clientX }));
}

beforeEach(() => {
  // jsdom has no layout; give the group a 1000px-wide box.
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({
    left: 0,
    top: 0,
    width: 1000,
    height: 500,
  } as DOMRect);
});
afterEach(() => {
  vi.restoreAllMocks();
});

describe('ResizablePanelGroup', () => {
  it('follows v-model:split set from outside', async () => {
    const split = ref(40);
    mount(PANELS('v-model:split="split"'), () => ({ split }));
    expect(handle().getAttribute('aria-valuenow')).toBe('40');

    split.value = 60;
    await nextTick();
    expect(handle().getAttribute('aria-valuenow')).toBe('60');
    expect(firstPanel().style.flex).toContain('60%');
    // The value isn't left on the root element as a stray attribute.
    expect(document.querySelector('.mako-resizable')!.hasAttribute('split')).toBe(false);
  });

  it('updates v-model:split from the keyboard', async () => {
    const split = ref(40);
    mount(PANELS('v-model:split="split"'), () => ({ split }));
    await fireEvent.keyDown(handle(), { key: 'ArrowRight' });
    expect(split.value).toBe(45);
    expect(handle().getAttribute('aria-valuenow')).toBe('45');
  });

  it('resizes while dragging and stops when the browser cancels the pointer', async () => {
    const onSplit = vi.fn();
    mount(PANELS(':default-split="40" @update:split="onSplit"'), () => ({ onSplit }));

    pointer('pointerdown', handle(), 400);
    pointer('pointermove', handle(), 550);
    await nextTick();
    expect(onSplit).toHaveBeenLastCalledWith(55);

    pointer('pointercancel', handle());
    pointer('pointermove', handle(), 700);
    pointer('pointermove', window, 700);
    expect(onSplit).toHaveBeenCalledTimes(1);
  });

  it('leaves no drag listeners on window when unmounted mid-drag', async () => {
    const added = vi.spyOn(window, 'addEventListener');
    const removed = vi.spyOn(window, 'removeEventListener');
    const show = ref(true);
    mount(`<div v-if="show">${PANELS('')}</div>`, () => ({ show }));

    pointer('pointerdown', handle(), 450);
    show.value = false;
    await nextTick();
    // Vue ignores events from an unmounted component, so check the listeners themselves.
    const pointerListeners = (spy: typeof added) =>
      spy.mock.calls.filter(([type]) => String(type).startsWith('pointer')).map(([, listener]) => listener);
    const leftover = pointerListeners(added).filter((l) => !pointerListeners(removed).includes(l));
    expect(leftover).toEqual([]);
  });
});
