import { describe, expect, it, vi } from 'vite-plus/test';
import { fireEvent, render, screen } from '@testing-library/vue';
import userEvent from '@testing-library/user-event';
import { defineComponent, nextTick } from 'vue';
import * as Mako from '../src';

/** Render an inline template with every library component registered. */
function mount(template: string, setup: () => Record<string, unknown> = () => ({})) {
  const Harness = defineComponent({ components: { ...Mako } as never, setup, template });
  return render(Harness);
}

describe('@joshbrowndev/materia-vui', () => {
  it('renders Window with custom 4-corner gradient CSS variables', () => {
    const { container } = mount(
      `<Window :corners="['#400080', '#200060', '#100040', '#000010']">Custom Corner Window</Window>`,
    );
    const win = container.firstElementChild as HTMLElement;
    expect(win.className).toContain('mako-window');
    expect(win.style.getPropertyValue('--mako-win-tl')).toBe('#400080');
    expect(win.style.getPropertyValue('--mako-win-br')).toBe('#000010');
  });

  it('supports keyboard navigation and selection in CommandList', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    mount(
      `<CommandList aria-label="Main Menu" @update:model-value="onSelect">
        <CommandItem value="item">Item</CommandItem>
        <CommandItem value="magic">Magic</CommandItem>
        <CommandItem value="save" disabled>Save</CommandItem>
      </CommandList>`,
      () => ({ onSelect }),
    );

    const itemOpt = screen.getByRole('option', { name: 'Item' });
    const magicOpt = screen.getByRole('option', { name: 'Magic' });
    const saveOpt = screen.getByRole('option', { name: 'Save' });
    expect(saveOpt.getAttribute('aria-disabled')).toBe('true');

    itemOpt.focus();
    await user.keyboard('{ArrowDown}');
    expect(document.activeElement).toBe(magicOpt);
    await user.keyboard('{Enter}');
    expect(onSelect).toHaveBeenCalledWith('magic');

    // Loops past the disabled item back to the start.
    await user.keyboard('{ArrowDown}');
    expect(document.activeElement).toBe(itemOpt);
  });

  it('moves by rows in a multi-column CommandList grid', async () => {
    const user = userEvent.setup();
    mount(
      `<CommandList aria-label="Magic" :columns="2">
        <CommandItem value="fire">Fire</CommandItem>
        <CommandItem value="ice">Ice</CommandItem>
        <CommandItem value="bolt">Bolt</CommandItem>
        <CommandItem value="quake">Quake</CommandItem>
      </CommandList>`,
    );
    screen.getByRole('option', { name: 'Fire' }).focus();
    await user.keyboard('{ArrowDown}');
    expect(document.activeElement).toBe(screen.getByRole('option', { name: 'Bolt' }));
    await user.keyboard('{ArrowRight}');
    expect(document.activeElement).toBe(screen.getByRole('option', { name: 'Quake' }));
  });

  it('renders Gauge with proper ARIA meter attributes and low-HP warning', () => {
    mount(`<Gauge variant="hp" label="HP" :value="200" :max="2000" />`);
    const meter = screen.getByRole('meter');
    expect(meter.getAttribute('aria-valuenow')).toBe('200');
    expect(meter.getAttribute('aria-valuemax')).toBe('2000');
    expect(screen.getByText('200/2000').className).toContain('mako-yellow');
  });

  it('switches panels in Tabs with click and keyboard', async () => {
    const user = userEvent.setup();
    mount(
      `<Tabs default-value="use">
        <TabsList aria-label="Item actions">
          <Tab value="use">Use</Tab>
          <Tab value="key">Key Items</Tab>
        </TabsList>
        <TabsPanel value="use">Potion x10</TabsPanel>
        <TabsPanel value="key">Lunar Harp</TabsPanel>
      </Tabs>`,
    );
    expect(screen.getByText('Potion x10')).toBeTruthy();
    const keyTab = screen.getByRole('tab', { name: 'Key Items' });
    await user.click(keyTab);
    expect(screen.getByText('Lunar Harp')).toBeTruthy();
    expect(keyTab.hasAttribute('data-selected')).toBe(true);
  });

  it('toggles Switch and adjusts Slider', async () => {
    const user = userEvent.setup();
    const onChecked = vi.fn();
    mount(
      `<Switch aria-label="Sound" off-label="Mono" on-label="Stereo" :default-value="true" @update:model-value="onChecked" />
       <Slider aria-label="Battle speed" min-label="Fast" max-label="Slow" :default-value="50" />`,
      () => ({ onChecked }),
    );
    const sw = screen.getByRole('switch', { name: 'Sound' });
    expect(sw.getAttribute('aria-checked')).toBe('true');
    expect(sw.hasAttribute('data-checked')).toBe(true);
    await user.click(sw);
    expect(onChecked).toHaveBeenCalledWith(false);
    expect(sw.hasAttribute('data-unchecked')).toBe(true);

    expect(screen.getByRole('slider', { name: 'Battle speed' })).toBeTruthy();
  });

  it('renders Button, DialogBox, CharacterCard, StatTable, Counter, Banner', async () => {
    const onClick = vi.fn();
    mount(
      `<Button @click="onClick">Confirm</Button>
       <DialogBox speaker="Keeper" text="Welcome. It's 100 credits a night." />
       <CharacterCard name="Aether" :level="48" :hp="2345" :max-hp="2345" :mp="559" :max-mp="559"
         :exp-percent="62" :limit-percent="100" :limit-level="2" />
       <StatTable :rows="[{ label: 'Strength', value: 64, delta: 2 }]" />
       <Counter :items="[{ label: 'Time', value: '30:30:46' }]" />
       <Banner>Received "Sniper CR" !</Banner>`,
      () => ({ onClick }),
    );
    await fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Keeper')).toBeTruthy();
    expect(screen.getByText('Aether')).toBeTruthy();
    expect(screen.getByText('+2')).toBeTruthy();
    expect(screen.getByText('30:30:46')).toBeTruthy();
    expect(screen.getByRole('status').textContent).toContain('Sniper CR');
  });

  it('renders and interacts with the core form components', async () => {
    const user = userEvent.setup();
    const onCheck = vi.fn();
    const onRadio = vi.fn();
    mount(
      `<Card>
        <CardHeader><CardTitle>Store</CardTitle><Badge variant="cyan">47957 G</Badge></CardHeader>
        <Separator />
        <CardContent>
          <Alert variant="warning"><AlertTitle>Low HP</AlertTitle><AlertDescription>Heal soon</AlertDescription></Alert>
          <Progress variant="exp" label="EXP" :value="50" />
          <Checkbox @update:model-value="onCheck">Link All</Checkbox>
          <RadioGroup aria-label="Slot" default-value="s1" @update:model-value="onRadio">
            <RadioGroupItem value="s1">SLOT 1</RadioGroupItem>
            <RadioGroupItem value="s2">SLOT 2</RadioGroupItem>
          </RadioGroup>
          <Label for="nm">Name</Label>
          <Input id="nm" default-value="Cloud" />
          <Select default-value="field">
            <SelectTrigger aria-label="Arrange"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="field">Field</SelectItem>
              <SelectItem value="battle">Battle</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>`,
      () => ({ onCheck, onRadio }),
    );
    expect(screen.getByRole('alert')).toBeTruthy();
    expect(screen.getByRole('progressbar')).toBeTruthy();
    expect(screen.getByRole('separator')).toBeTruthy();
    expect((screen.getByLabelText('Name') as HTMLInputElement).value).toBe('Cloud');

    await user.click(screen.getByRole('checkbox', { name: 'Link All' }));
    expect(onCheck).toHaveBeenCalledWith(true);

    await user.click(screen.getByRole('radio', { name: 'SLOT 2' }));
    expect(onRadio).toHaveBeenCalledWith('s2');
  });

  it('renders Accordion, Avatar, Breadcrumb, Table, Textarea, Toggle', async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    mount(
      `<Accordion :default-value="['wep']">
        <AccordionItem value="wep">
          <AccordionTrigger>Weapons</AccordionTrigger>
          <AccordionContent>Buster Sword</AccordionContent>
        </AccordionItem>
      </Accordion>
      <Avatar><AvatarFallback>CL</AvatarFallback></Avatar>
      <Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbPage>Equip</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>
      <Table>
        <TableHeader><TableRow><TableHead>Item</TableHead></TableRow></TableHeader>
        <TableBody><TableRow><TableCell>Potion</TableCell></TableRow></TableBody>
      </Table>
      <Textarea aria-label="Note" default-value="Midgar" />
      <ToggleGroup aria-label="Modes" @update:model-value="onToggle">
        <Toggle value="attack">attack</Toggle>
      </ToggleGroup>`,
      () => ({ onToggle }),
    );
    expect(screen.getByText('Buster Sword')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Weapons' }).hasAttribute('data-open')).toBe(true);
    expect(screen.getByText('CL')).toBeTruthy();
    expect(screen.getByText('Equip')).toBeTruthy();
    expect(screen.getByText('Potion')).toBeTruthy();
    expect(screen.getByLabelText('Note')).toBeTruthy();

    const attack = screen.getByRole('button', { name: 'attack' });
    await user.click(attack);
    expect(onToggle).toHaveBeenCalledWith(['attack']);
    expect(attack.hasAttribute('data-pressed')).toBe(true);
  });

  it('opens DropdownMenu with DropdownMenuLabel and fires action', async () => {
    const user = userEvent.setup();
    const onAction = vi.fn();
    mount(
      `<DropdownMenu @action="onAction">
        <DropdownMenuTrigger>Arrange</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Sort By</DropdownMenuLabel>
          <DropdownMenuItem value="Field">Field</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>`,
      () => ({ onAction }),
    );
    // Reka opens dropdowns on pointerdown/keyboard.
    screen.getByRole('button', { name: 'Arrange' }).focus();
    await user.keyboard('{Enter}');
    expect(await screen.findByText('Sort By')).toBeTruthy();
    await user.click(screen.getByRole('menuitem', { name: 'Field' }));
    expect(onAction).toHaveBeenCalledWith('Field');
  });

  it('renders Collapsible, Combobox, ContextMenu, Drawer, HoverCard, InputOTP, Menubar, Pagination, Skeleton, Spinner', async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    const onMenuAction = vi.fn();
    const onContextAction = vi.fn();
    mount(
      `<Collapsible>
        <CollapsibleTrigger>Equipment Details</CollapsibleTrigger>
        <CollapsibleContent>Buster Sword</CollapsibleContent>
      </Collapsible>

      <Combobox default-value="Fire">
        <ComboboxLabel>Equip Materia</ComboboxLabel>
        <ComboboxInput placeholder="Search..." />
        <ComboboxContent>
          <ComboboxItem value="Fire">Fire</ComboboxItem>
          <ComboboxItem value="Ice">Ice</ComboboxItem>
        </ComboboxContent>
      </Combobox>

      <ContextMenu @action="onContextAction">
        <ContextMenuTrigger>Weapon Target</ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem value="Equip">Equip</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>

      <Drawer side="right">
        <DrawerTrigger>Open Drawer</DrawerTrigger>
        <DrawerContent>
          <DrawerTitle>Active Party</DrawerTitle>
          <DrawerDescription>Cloud LV 36</DrawerDescription>
          <DrawerClose>Close</DrawerClose>
        </DrawerContent>
      </Drawer>

      <HoverCard>
        <HoverCardTrigger href="#sword">Buster Link</HoverCardTrigger>
        <HoverCardContent>ATK +18</HoverCardContent>
      </HoverCard>

      <InputOTP :max-length="4" default-value="77" aria-label="Reactor Code">
        <InputOTPGroup><InputOTPSlot :index="0" /><InputOTPSlot :index="1" /></InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup><InputOTPSlot :index="2" /><InputOTPSlot :index="3" /></InputOTPGroup>
      </InputOTP>

      <Menubar aria-label="Main bar">
        <MenubarMenu @action="onMenuAction">
          <MenubarTrigger>Item</MenubarTrigger>
          <MenubarContent>
            <MenubarItem value="Use">Use</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>

      <Pagination :page-count="5" :default-page="1" @update:page="onPageChange" />
      <Skeleton :width="80" :height="20" data-testid="skel" />
      <Spinner label="Loading save" />`,
      () => ({ onPageChange, onMenuAction, onContextAction }),
    );

    // Collapsible toggles open
    await user.click(screen.getByRole('button', { name: 'Equipment Details' }));
    expect(screen.getByText('Buster Sword')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Equipment Details' }).hasAttribute('data-open')).toBe(true);

    // Combobox input is labelled and shows the selected value
    expect((screen.getByLabelText('Equip Materia') as HTMLInputElement).value).toBe('Fire');

    // ContextMenu opens on right-click and fires action
    await fireEvent.contextMenu(screen.getByText('Weapon Target'));
    await user.click(await screen.findByRole('menuitem', { name: 'Equip' }));
    expect(onContextAction).toHaveBeenCalledWith('Equip');

    // Drawer opens and displays title
    await user.click(screen.getByRole('button', { name: 'Open Drawer' }));
    expect(await screen.findByText('Active Party')).toBeTruthy();
    expect(screen.getByRole('dialog').getAttribute('data-side')).toBe('right');
    await user.click(screen.getByRole('button', { name: 'Close' }));

    // HoverCard trigger present
    expect(screen.getByText('Buster Link')).toBeTruthy();

    // InputOTP renders an accessible input and shows the default digits
    const otp = screen.getByLabelText('Reactor Code') as HTMLInputElement;
    expect(otp.value).toBe('77');
    expect(document.querySelectorAll('.mako-otp-slot')[1].textContent).toBe('7');

    // Menubar opens menu and fires action
    const menubarTrigger = screen.getByRole('menuitem', { name: 'Item' });
    menubarTrigger.focus();
    await user.keyboard('{Enter}');
    await user.click(await screen.findByRole('menuitem', { name: 'Use' }));
    expect(onMenuAction).toHaveBeenCalledWith('Use');

    // Pagination advances page
    await user.click(screen.getByRole('button', { name: /Next/i }));
    expect(onPageChange).toHaveBeenCalledWith(2);

    // Skeleton and Spinner render
    expect(screen.getByTestId('skel')).toBeTruthy();
    expect(screen.getByRole('status', { name: 'Loading save' })).toBeTruthy();
  });

  it('filters OTP input to digits and fires complete', async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    mount(
      `<InputOTP :max-length="4" aria-label="PIN" @complete="onComplete">
        <InputOTPGroup>
          <InputOTPSlot :index="0" /><InputOTPSlot :index="1" /><InputOTPSlot :index="2" /><InputOTPSlot :index="3" />
        </InputOTPGroup>
      </InputOTP>`,
      () => ({ onComplete }),
    );
    const input = screen.getByLabelText('PIN') as HTMLInputElement;
    await user.type(input, '1a2b34');
    expect(input.value).toBe('1234');
    expect(onComplete).toHaveBeenCalledWith('1234');
  });

  it('toggles SoundProvider state and safely invokes play() in headless environments', async () => {
    const user = userEvent.setup();
    const SoundHarness = defineComponent({
      setup: () => ({ sfx: Mako.useSound() }),
      template: `<div>
        <span data-testid="sfx-state">{{ sfx.enabled ? 'on' : 'off' }}</span>
        <button type="button" @click="sfx.setEnabled(!sfx.enabled)">Toggle SFX</button>
        <button type="button" @click="sfx.play('confirm')">Play Confirm</button>
      </div>`,
    });
    render(
      defineComponent({
        components: { SoundProvider: Mako.SoundProvider, SoundHarness },
        template: `<SoundProvider :default-enabled="true"><SoundHarness /></SoundProvider>`,
      }),
    );
    expect(screen.getByTestId('sfx-state').textContent).toBe('on');
    await user.click(screen.getByRole('button', { name: 'Play Confirm' }));
    await user.click(screen.getByRole('button', { name: 'Toggle SFX' }));
    expect(screen.getByTestId('sfx-state').textContent).toBe('off');
  });

  it('renders ButtonGroup, Calendar, Chart, DataTable, DatePicker, Field, InputGroup, NavigationMenu, Resizable', async () => {
    const user = userEvent.setup();
    const onSelectDate = vi.fn();
    mount(
      `<ButtonGroup><Button>Attack</Button><Button>Magic</Button></ButtonGroup>

      <Calendar :default-month="new Date(1997, 0, 1)" @select="onSelectDate" />

      <Chart title="Stats" :data="[{ label: 'HP', value: 80, variant: 'hp' }, { label: 'LIMIT', value: 100, variant: 'limit' }]" />

      <DataTable
        :columns="[{ key: 'name', header: 'Item', sortable: true }, { key: 'price', header: 'Gil', sortable: true }]"
        :data="[{ name: 'Potion', price: 50 }, { name: 'Elixir', price: 9999 }]"
        filter-key="name"
        filter-placeholder="Search bag..."
      />

      <DatePicker placeholder="Mission date" />

      <Field>
        <FieldLabel for="f1">Hero</FieldLabel>
        <InputGroup><InputGroupAddon>LV</InputGroupAddon><Input id="f1" default-value="36" /></InputGroup>
        <FieldDescription>Current level</FieldDescription>
        <FieldError>Max level reached</FieldError>
      </Field>

      <NavigationMenu>
        <NavigationMenuItem value="party">
          <NavigationMenuTrigger>Party</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#status">Status</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenu>

      <ResizablePanelGroup :default-split="40">
        <div>Left Pane</div>
        <div>Right Pane</div>
      </ResizablePanelGroup>`,
      () => ({ onSelectDate }),
    );

    expect(screen.getByRole('group')).toBeTruthy();

    await user.click(screen.getByRole('button', { name: /Jan 31 1997/i }));
    expect(onSelectDate).toHaveBeenCalledTimes(1);

    expect(screen.getByRole('meter', { name: 'HP' })).toBeTruthy();
    expect(screen.getByRole('meter', { name: 'LIMIT' })).toBeTruthy();

    await user.type(screen.getByLabelText('Search bag...'), 'Elixir');
    expect(screen.getByText('Elixir')).toBeTruthy();
    expect(screen.queryByText('Potion')).toBeNull();

    // Sorting by price desc then asc
    await user.clear(screen.getByLabelText('Search bag...'));
    await user.click(screen.getByRole('button', { name: 'Gil' }));
    await user.click(screen.getByRole('button', { name: 'Gil' }));
    const firstCell = document.querySelector('.mako-datatable tbody tr td');
    expect(firstCell?.textContent).toBe('Elixir');

    expect(screen.getByRole('button', { name: 'Mission date' })).toBeTruthy();

    expect(screen.getByLabelText('Hero')).toBeTruthy();
    expect(screen.getByText('Max level reached')).toBeTruthy();

    await user.click(screen.getByRole('button', { name: 'Party' }));
    expect(screen.getByText('Status')).toBeTruthy();

    const handle = screen.getByRole('separator', { name: 'Resize panels' });
    expect(handle.getAttribute('aria-valuenow')).toBe('40');
    expect(screen.getByText('Left Pane')).toBeTruthy();
    expect(screen.getByText('Right Pane')).toBeTruthy();
    handle.focus();
    await user.keyboard('{ArrowRight}');
    expect(handle.getAttribute('aria-valuenow')).toBe('45');
  });

  it('shows, actions, and dismisses toasts via createToaster', async () => {
    const user = userEvent.setup();
    const toaster = Mako.createToaster();
    const onAction = vi.fn();
    render(
      defineComponent({
        components: { Toaster: Mako.Toaster },
        setup: () => ({ toaster }),
        template: `<Toaster :toaster="toaster" />`,
      }),
    );

    toaster('Saved to FILE 01', { description: 'Rocket Launch Pad Area', action: { label: 'OK', onAction } });
    await nextTick();
    expect(screen.getByText('Saved to FILE 01')).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'OK' }));
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(toaster.toasts).toHaveLength(0);

    const id = toaster.loading('Saving...');
    toaster.update(id, { title: 'Saved!' });
    await nextTick();
    expect(screen.getByText('Saved!')).toBeTruthy();
    toaster.dismiss();
    expect(toaster.toasts).toHaveLength(0);
  });

  it('opens Dialog, plays through Popover and AlertDialog', async () => {
    const user = userEvent.setup();
    const onOpen = vi.fn();
    mount(
      `<Dialog @update:open="onOpen">
        <DialogTrigger>Open Save</DialogTrigger>
        <DialogContent>
          <DialogTitle>Save Game</DialogTitle>
          <DialogDescription>Overwrite FILE 01?</DialogDescription>
          <DialogClose>Cancel</DialogClose>
        </DialogContent>
      </Dialog>
      <AlertDialog>
        <AlertDialogTrigger>Quit</AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle>Quit game?</AlertDialogTitle>
          <AlertDialogDescription>Unsaved progress will be lost.</AlertDialogDescription>
          <AlertDialogCancel>No</AlertDialogCancel>
          <AlertDialogAction>Yes</AlertDialogAction>
        </AlertDialogContent>
      </AlertDialog>
      <Popover>
        <PopoverTrigger>Info</PopoverTrigger>
        <PopoverContent><PopoverTitle>Materia</PopoverTitle><PopoverDescription>Level 2</PopoverDescription></PopoverContent>
      </Popover>`,
      () => ({ onOpen }),
    );
    await user.click(screen.getByRole('button', { name: 'Open Save' }));
    expect(await screen.findByText('Overwrite FILE 01?')).toBeTruthy();
    expect(onOpen).toHaveBeenCalledWith(true);
    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(onOpen).toHaveBeenCalledWith(false);

    await user.click(screen.getByRole('button', { name: 'Quit' }));
    expect(await screen.findByRole('alertdialog')).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'No' }));

    await user.click(screen.getByRole('button', { name: 'Info' }));
    expect(await screen.findByText('Level 2')).toBeTruthy();
  });
});
