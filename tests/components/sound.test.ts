import { afterEach, beforeEach, describe, expect, it, vi } from 'vite-plus/test';
import { screen } from '@testing-library/vue';
import { mount } from './helpers';

// Stand-in for the Web Audio API that counts how many sounds start playing.
const started = vi.fn();
class FakeAudioContext {
  state = 'running';
  destination = {};
  resume = () => Promise.resolve();
  decodeAudioData = () => Promise.resolve({});
  createGain = () => ({ gain: { value: 0 }, connect() {} });
  createBufferSource = () => ({ buffer: null, connect() {}, start: started });
}

beforeEach(() => {
  vi.stubGlobal('AudioContext', FakeAudioContext);
  // Sounds are rate-limited by performance.now(), so control the clock.
  vi.useFakeTimers({ toFake: ['performance'] });
  // Start well past the provider's startup quiet period.
  vi.advanceTimersByTime(1000);
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

/** Dispatch a pointer transition, then let time pass beyond the sound rate limit. */
async function move(type: 'pointerover' | 'pointerout', target: Element, relatedTarget: Element) {
  target.dispatchEvent(new MouseEvent(type, { bubbles: true, relatedTarget }));
  vi.advanceTimersByTime(200);
  // Let the (fake) buffer decode finish before counting.
  await new Promise((resolve) => setTimeout(resolve, 0));
}

function setup() {
  mount(`
    <SoundProvider>
      <CommandList aria-label="Items">
        <CommandItem value="potion"><template #icon><span data-testid="icon">+</span></template>Potion</CommandItem>
      </CommandList>
      <p data-testid="outside">Outside</p>
    </SoundProvider>`);
  return {
    item: screen.getByRole('option', { name: /Potion/ }),
    icon: screen.getByTestId('icon'),
    outside: screen.getByTestId('outside'),
  };
}

describe('automatic cursor sound', () => {
  it('plays once while the pointer moves within one item', async () => {
    const { item, icon, outside } = setup();
    await move('pointerover', item, outside);
    expect(started).toHaveBeenCalledTimes(1);

    // Onto the item's icon and back: still the same item.
    await move('pointerout', item, icon);
    await move('pointerover', icon, item);
    await move('pointerout', icon, item);
    await move('pointerover', item, icon);
    expect(started).toHaveBeenCalledTimes(1);
  });

  it('plays again after the pointer leaves the item from one of its children', async () => {
    const { item, icon, outside } = setup();
    await move('pointerover', item, outside);
    await move('pointerout', item, icon);
    await move('pointerover', icon, item);
    expect(started).toHaveBeenCalledTimes(1);

    await move('pointerout', icon, outside);
    await move('pointerover', outside, icon);
    await move('pointerover', item, outside);
    expect(started).toHaveBeenCalledTimes(2);
  });
});
