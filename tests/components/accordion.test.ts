import { describe, expect, it, vi } from 'vite-plus/test';
import { cleanup, screen } from '@testing-library/vue';
import { nextTick, ref } from 'vue';
import { playSound } from '../../src/composables/sound';
import { mount } from './helpers';

vi.mock('../../src/composables/sound', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  playSound: vi.fn(),
}));

const ACCORDION = (attrs = '') => `
  <Accordion ${attrs}>
    <AccordionItem value="wep">
      <AccordionTrigger>Weapons</AccordionTrigger>
      <AccordionContent>Buster Sword</AccordionContent>
    </AccordionItem>
    <AccordionItem value="arm">
      <AccordionTrigger>Armor</AccordionTrigger>
      <AccordionContent>Bronze Bangle</AccordionContent>
    </AccordionItem>
    <AccordionItem value="acc" disabled>
      <AccordionTrigger>Accessories</AccordionTrigger>
      <AccordionContent>Ribbon</AccordionContent>
    </AccordionItem>
  </Accordion>`;

const trigger = (name: string) => screen.getByRole('button', { name });
const expanded = () =>
  screen
    .getAllByRole('button')
    .filter((b) => b.getAttribute('aria-expanded') === 'true')
    .map((b) => b.textContent?.trim());

describe('Accordion', () => {
  it('starts closed, or with the default items open', () => {
    mount(ACCORDION());
    expect(expanded()).toEqual([]);
    cleanup();
    mount(ACCORDION(`:default-value="['arm']"`));
    expect(expanded()).toEqual(['Armor']);
    expect(screen.getByText('Bronze Bangle')).toBeTruthy();
  });

  it('opens one item at a time by default', async () => {
    const onUpdate = vi.fn();
    const { user } = mount(ACCORDION('@update:model-value="onUpdate"'), () => ({ onUpdate }));
    await user.click(trigger('Weapons'));
    expect(expanded()).toEqual(['Weapons']);
    expect(onUpdate).toHaveBeenLastCalledWith(['wep']);
    expect(playSound).toHaveBeenLastCalledWith('confirm');

    await user.click(trigger('Armor'));
    expect(expanded()).toEqual(['Armor']);
    expect(onUpdate).toHaveBeenLastCalledWith(['arm']);
  });

  it('closes the open item when its trigger is clicked again, with the cancel sound', async () => {
    const onUpdate = vi.fn();
    const { user } = mount(ACCORDION(`:default-value="['wep']" @update:model-value="onUpdate"`), () => ({ onUpdate }));
    await user.click(trigger('Weapons'));
    expect(expanded()).toEqual([]);
    expect(onUpdate).toHaveBeenLastCalledWith([]);
    expect(playSound).toHaveBeenLastCalledWith('cancel');
  });

  it('keeps several items open in multiple mode', async () => {
    const onUpdate = vi.fn();
    const { user } = mount(ACCORDION('multiple @update:model-value="onUpdate"'), () => ({ onUpdate }));
    await user.click(trigger('Weapons'));
    await user.click(trigger('Armor'));
    expect(expanded()).toEqual(['Weapons', 'Armor']);
    expect(onUpdate).toHaveBeenLastCalledWith(['wep', 'arm']);
  });

  it('ignores disabled items', async () => {
    const { user } = mount(ACCORDION());
    await user.click(trigger('Accessories'));
    expect(expanded()).toEqual([]);
  });

  it('follows v-model changes from outside', async () => {
    const open = ref<string[]>([]);
    const { user } = mount(ACCORDION('v-model="open"'), () => ({ open }));
    open.value = ['arm'];
    await nextTick();
    expect(expanded()).toEqual(['Armor']);

    await user.click(trigger('Weapons'));
    expect(open.value).toEqual(['wep']);
  });

  it('can be disabled as a whole', async () => {
    const { user } = mount(ACCORDION('disabled'));
    await user.click(trigger('Weapons'));
    expect(expanded()).toEqual([]);
  });
});
