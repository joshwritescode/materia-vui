import { describe, expect, it } from 'vite-plus/test';
import { userEvent } from 'vite-plus/test/browser';
import { screen, waitFor } from '@testing-library/vue';
import { mount } from './helpers';

/** Every element from `el` up to (and including) `stop` that would clip its contents. */
function clippingAncestors(el: Element, stop: Element) {
  const clipping: string[] = [];
  for (let node: Element | null = el.parentElement; node; node = node.parentElement) {
    const { overflowX, overflowY } = getComputedStyle(node);
    if (overflowX !== 'visible' || overflowY !== 'visible') clipping.push(node.className || node.tagName);
    if (node === stop) break;
  }
  return clipping;
}

describe('hand cursor in popup lists', () => {
  it('is not clipped by the Select list', async () => {
    mount(`
      <Select default-value="field">
        <SelectTrigger aria-label="Arrange"><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectItem value="field">Field</SelectItem>
          <SelectItem value="battle">Battle</SelectItem>
        </SelectContent>
      </Select>`);
    await userEvent.click(screen.getByRole('combobox', { name: 'Arrange' }));
    const option = await screen.findByRole('option', { name: 'Battle' });
    expect(clippingAncestors(option, option.closest('.mako-select-content')!)).toEqual([]);
  });

  it('is not clipped by the Combobox list', async () => {
    mount(`
      <Combobox>
        <ComboboxInput placeholder="Search" />
        <ComboboxContent>
          <ComboboxItem value="Fire">Fire</ComboboxItem>
          <ComboboxItem value="Ice">Ice</ComboboxItem>
        </ComboboxContent>
      </Combobox>`);
    await userEvent.click(screen.getByPlaceholderText('Search'));
    const option = await screen.findByRole('option', { name: 'Ice' });
    expect(clippingAncestors(option, option.closest('.mako-combobox-content')!)).toEqual([]);
  });
});

describe('NavigationMenu panel', () => {
  it('draws above the window that follows it', async () => {
    mount(`
      <div style="display: grid; gap: 8px; width: 600px">
        <Window>
          <NavigationMenu>
            <NavigationMenuItem value="party">
              <NavigationMenuTrigger>Party</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div style="height: 160px">
                  <NavigationMenuLink href="#status">Status</NavigationMenuLink>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenu>
        </Window>
        <Window data-testid="below" style="height: 200px">Installation</Window>
      </div>`);
    await userEvent.click(screen.getByRole('button', { name: 'Party' }));
    const panel = (await screen.findByRole('link', { name: 'Status' })).closest<HTMLElement>('.mako-navmenu-panel')!;
    const below = screen.getByTestId('below').getBoundingClientRect();

    await waitFor(() => {
      const rect = panel.getBoundingClientRect();
      // The panel must reach into the next window for this test to mean anything.
      expect(rect.bottom).toBeGreaterThan(below.top + 20);
      const hit = document.elementFromPoint(rect.left + rect.width / 2, below.top + 10);
      expect(panel.contains(hit)).toBe(true);
    });
  });
});

describe('Textarea ruled lines', () => {
  it('uses a 36px line height and moves the rules with the text when scrolled', async () => {
    mount(`<Textarea aria-label="Note" style="height: 108px" />`);
    const textarea = screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Note' });
    await userEvent.type(textarea, 'one{Enter}two{Enter}three{Enter}four{Enter}five{Enter}six');

    const style = getComputedStyle(textarea);
    expect(style.lineHeight).toBe('36px');
    expect(style.backgroundSize).toBe('100% 36px');
    expect(textarea.scrollHeight).toBeGreaterThan(textarea.clientHeight);

    textarea.scrollTop = 72;
    await waitFor(() => expect(getComputedStyle(textarea).backgroundPositionY).toBe('-72px'));
    textarea.scrollTop = 0;
    await waitFor(() => expect(getComputedStyle(textarea).backgroundPositionY).toBe('0px'));
  });
});
