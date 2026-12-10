import { defineAsyncComponent, type Component } from 'vue';

export interface DocEntry {
  id: string;
  name: string;
  description: string;
  /** Minimal usage snippet shown on the Getting Started tab. */
  gettingStarted: string;
  /** The live demo shown on the Preview tab. */
  Preview: Component;
  /** File name of the demo component, e.g. 'SliderDemo.vue'. */
  file: string;
  /** Loads the demo's .vue source, shown on the Code tab. */
  loadSource: () => Promise<string>;
}

// Each demo (and its source text) is its own chunk, loaded when first needed.
const demos = import.meta.glob<{ default: Component }>('./demos/*Demo.vue');
const sources = import.meta.glob<string>('./demos/*Demo.vue', { query: '?raw', import: 'default' });
const demo = (name: string) => {
  const path = `./demos/${name}.vue`;
  if (!demos[path] || !sources[path]) throw new Error(`Missing demo: ${path}`);
  return { Preview: defineAsyncComponent(demos[path]), file: `${name}.vue`, loadSource: sources[path] };
};

const PKG = '@joshbrowndev/materia-vui';
// Long import lists are written one group per line and printed as a multi-line import.
const importList = (imports: string) =>
  imports.includes('\n')
    ? `{\n${imports
        .trim()
        .split('\n')
        .map((l) => `  ${l.trim()}`)
        .join('\n')}\n}`
    : `{ ${imports} }`;
const sfc = (imports: string, template: string, script = '') =>
  `<script setup lang="ts">
import ${importList(imports)} from '${PKG}';${script ? `\n${script}` : ''}
</script>

<template>
${template
  .trim()
  .split('\n')
  .map((l) => `  ${l}`)
  .join('\n')}
</template>`;

const ENTRIES: DocEntry[] = [
  {
    id: 'accordion',
    name: 'Accordion',
    description: 'Stacked collapsible bevel panels powered by the Reka UI accordion.',
    ...demo('AccordionDemo'),
    gettingStarted: sfc(
      'Accordion, AccordionItem, AccordionTrigger, AccordionContent',
      `<Accordion :default-value="['wep']">
  <AccordionItem value="wep">
    <AccordionTrigger>Weapons</AccordionTrigger>
    <AccordionContent>Buster Sword · Hardedge</AccordionContent>
  </AccordionItem>
</Accordion>`,
    ),
  },
  {
    id: 'alert',
    name: 'Alert',
    description: 'Field notification banner with default, warning (yellow), and destructive (red) variants.',
    ...demo('AlertDemo'),
    gettingStarted: sfc(
      'Alert, AlertTitle, AlertDescription',
      `<Alert>
  <AlertTitle>Item Acquired</AlertTitle>
  <AlertDescription>Received "Sniper CR" !</AlertDescription>
</Alert>`,
    ),
  },
  {
    id: 'alert-dialog',
    name: 'Alert Dialog',
    description: 'Modal confirmation dialog with focus trapping and Yes/No hand-cursor actions.',
    ...demo('AlertDialogDemo'),
    gettingStarted: sfc(
      `
  AlertDialog, AlertDialogTrigger, AlertDialogContent,
  AlertDialogTitle, AlertDialogDescription,
  AlertDialogAction, AlertDialogCancel,
`,
      `<AlertDialog>
  <AlertDialogTrigger>Overwrite FILE 01</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogTitle>Overwrite save file?</AlertDialogTitle>
    <AlertDialogDescription>FILE 01 will be replaced.</AlertDialogDescription>
    <AlertDialogAction @click="save">Yes</AlertDialogAction>
    <AlertDialogCancel>No</AlertDialogCancel>
  </AlertDialogContent>
</AlertDialog>`,
    ),
  },
  {
    id: 'avatar',
    name: 'Avatar',
    description: 'Framed portrait box with crisp pixelated rendering and fallback initials.',
    ...demo('AvatarDemo'),
    gettingStarted: sfc(
      'Avatar, AvatarImage, AvatarFallback',
      `<Avatar>
  <AvatarImage src="/portraits/cloud.png" alt="Cloud" />
  <AvatarFallback>CL</AvatarFallback>
</Avatar>`,
    ),
  },
  {
    id: 'badge',
    name: 'Badge',
    description: 'Compact bevelled status plaque inspired by FF7 corner screen titles and FILE labels.',
    ...demo('BadgeDemo'),
    gettingStarted: sfc(
      'Badge',
      `<Badge>Status</Badge>
<Badge variant="cyan">FILE 01</Badge>
<Badge variant="yellow">LIMIT READY</Badge>
<Badge variant="destructive">KO</Badge>`,
    ),
  },
  {
    id: 'breadcrumb',
    name: 'Breadcrumb',
    description: 'Inline navigation trail with cyan chevron separators.',
    ...demo('BreadcrumbDemo'),
    gettingStarted: sfc(
      'Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator',
      `<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="#">Menu</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>Weapon</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
    ),
  },
  {
    id: 'button',
    name: 'Button',
    description:
      'Framed bevel button and ghost command action with the pixel-extracted FF7 gloved cursor on hover and focus.',
    ...demo('ButtonDemo'),
    gettingStarted: sfc(
      'Button',
      `<Button @click="confirm">Confirm</Button>
<Button variant="ghost">Ghost Action</Button>
<Button variant="destructive">Escape</Button>
<Button disabled>Save</Button>`,
    ),
  },
  {
    id: 'button-group',
    name: 'Button Group',
    description: 'Joined horizontal or vertical FF7 bevel button group with shared metallic borders.',
    ...demo('ButtonGroupDemo'),
    gettingStarted: sfc(
      'Button, ButtonGroup',
      `<ButtonGroup>
  <Button>Attack</Button>
  <Button>Magic</Button>
  <Button>Item</Button>
</ButtonGroup>`,
    ),
  },
  {
    id: 'calendar',
    name: 'Calendar',
    description:
      'FF7 month grid calendar with pixel-crisp month navigation, Silkscreen weekday headers, cyan today underline, and SFX.',
    ...demo('CalendarDemo'),
    gettingStarted: sfc(
      'Calendar',
      `<Calendar v-model="date" />`,
      `import { ref } from 'vue';\n\nconst date = ref<Date | null>(new Date());`,
    ),
  },
  {
    id: 'card',
    name: 'Card',
    description: 'Composable full-bleed cylindrical bevel window with Header, Title, Description, Content, and Footer.',
    ...demo('CardDemo'),
    gettingStarted: sfc(
      'Card, CardHeader, CardTitle, CardContent, CardFooter, Separator',
      `<Card>
  <CardHeader>
    <CardTitle>General Store</CardTitle>
  </CardHeader>
  <Separator />
  <CardContent>Potion · 50G</CardContent>
  <CardFooter>Buy / Sell</CardFooter>
</Card>`,
    ),
  },
  {
    id: 'chart',
    name: 'Chart',
    description:
      'Vertical bar chart reusing FF7 metallic-bevel gauges (HP, MP, EXP, pulsing Limit, ATB) with tabular value readouts.',
    ...demo('ChartDemo'),
    gettingStarted: sfc(
      'Chart',
      `<Chart
  title="Cloud · Battle Gauges"
  :data="[
    { label: 'HP', value: 84, variant: 'hp', valueText: '2345' },
    { label: 'MP', value: 68, variant: 'mp', valueText: '559' },
    { label: 'LIMIT', value: 100, variant: 'limit', valueText: 'MAX' },
  ]"
/>`,
    ),
  },
  {
    id: 'checkbox',
    name: 'Checkbox',
    description:
      'Accessible checkbox rendered as a pixel-extracted empty Materia socket that slots in a glowing orb when checked.',
    ...demo('CheckboxDemo'),
    gettingStarted: sfc(
      'Checkbox',
      `<Checkbox v-model="linked">Link All Materia</Checkbox>`,
      `import { ref } from 'vue';\n\nconst linked = ref(true);`,
    ),
  },
  {
    id: 'collapsible',
    name: 'Collapsible',
    description: 'Single expandable/collapsible section with FF7 pixel triangle caret and sliding panel.',
    ...demo('CollapsibleDemo'),
    gettingStarted: sfc(
      'Collapsible, CollapsibleTrigger, CollapsibleContent',
      `<Collapsible default-open>
  <CollapsibleTrigger>Equipment Details</CollapsibleTrigger>
  <CollapsibleContent>
    Weapon · Buster Sword (ATK +18)
  </CollapsibleContent>
</Collapsible>`,
    ),
  },
  {
    id: 'combobox',
    name: 'Combobox',
    description: 'Searchable autocomplete picker pairing the Name Entry input with a floating FF7 command popup.',
    ...demo('ComboboxDemo'),
    gettingStarted: sfc(
      'Combobox, ComboboxLabel, ComboboxInput, ComboboxContent, ComboboxItem',
      `<Combobox default-value="Fire">
  <ComboboxLabel>Equip Materia</ComboboxLabel>
  <ComboboxInput placeholder="Search Materia..." />
  <ComboboxContent>
    <ComboboxItem value="Fire">Fire</ComboboxItem>
    <ComboboxItem value="Ice">Ice</ComboboxItem>
    <ComboboxItem value="Bolt">Bolt</ComboboxItem>
  </ComboboxContent>
</Combobox>`,
    ),
  },
  {
    id: 'command',
    name: 'Command',
    description:
      'Keyboard-first command menu with overlapping gloved hand cursor, looping arrow keys, and grid layouts.',
    ...demo('CommandDemo'),
    gettingStarted: sfc(
      'Window, Command, CommandItem',
      `<Window compact>
  <Command v-model="choice" aria-label="Main Menu">
    <CommandItem value="item">Item</CommandItem>
    <CommandItem value="magic">Magic</CommandItem>
    <CommandItem value="save" disabled>Save</CommandItem>
  </Command>
</Window>`,
      `import { ref } from 'vue';\n\nconst choice = ref<string | null>('item');`,
    ),
  },
  {
    id: 'context-menu',
    name: 'Context Menu',
    description: 'Right-click command popup with straddling pixel hand cursor and keyboard navigation.',
    ...demo('ContextMenuDemo'),
    gettingStarted: sfc(
      'ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem, ContextMenuSeparator',
      `<ContextMenu @action="console.log">
  <ContextMenuTrigger>Right-click me</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem value="Equip">Equip</ContextMenuItem>
    <ContextMenuItem value="Arrange">Arrange</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem value="Remove">Remove</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,
    ),
  },
  {
    id: 'data-table',
    name: 'Data Table',
    description: 'Sortable, searchable, paginated FF7 data table composing Window, Input, Table, and Pagination.',
    ...demo('DataTableDemo'),
    gettingStarted: sfc(
      'DataTable',
      `<DataTable
  :columns="[
    { key: 'name', header: 'Item', sortable: true },
    { key: 'price', header: 'Gil', sortable: true, align: 'right' },
  ]"
  :data="rows"
  filter-key="name"
  :page-size="4"
>
  <!-- Optional custom cell -->
  <template #cell-price="{ row }">{{ row.price }} G</template>
</DataTable>`,
    ),
  },
  {
    id: 'date-picker',
    name: 'Date Picker',
    description: 'Popover date picker pairing an FF7 trigger button with the Calendar grid and sound effects.',
    ...demo('DatePickerDemo'),
    gettingStarted: sfc(
      'DatePicker',
      `<DatePicker v-model="date" />`,
      `import { ref } from 'vue';\n\nconst date = ref<Date | null>(null);`,
    ),
  },
  {
    id: 'dialog',
    name: 'Dialog',
    description: 'Modal dialog plus inline typewriter DialogBox for RPG field speech.',
    ...demo('DialogDemo'),
    gettingStarted: sfc(
      'DialogBox',
      `<DialogBox
  speaker="Innkeeper"
  text="...Welcome. It's 100 gil a night......"
  typewriter
/>`,
    ),
  },
  {
    id: 'drawer',
    name: 'Drawer',
    description: 'Edge-anchored slide-over FF7 bevel window supporting right, left, top, and bottom sides.',
    ...demo('DrawerDemo'),
    gettingStarted: sfc(
      'Drawer, DrawerTrigger, DrawerContent, DrawerTitle, DrawerDescription, DrawerClose',
      `<Drawer side="right">
  <DrawerTrigger>Party Status</DrawerTrigger>
  <DrawerContent>
    <DrawerTitle>Active Party</DrawerTitle>
    <DrawerDescription>Cloud · LV 36 · HP 1756/1756</DrawerDescription>
    <DrawerClose>Close</DrawerClose>
  </DrawerContent>
</Drawer>`,
    ),
  },
  {
    id: 'dropdown-menu',
    name: 'Dropdown Menu',
    description: 'Floating overlapping FF7 action menu with keyboard navigation.',
    ...demo('DropdownMenuDemo'),
    gettingStarted: sfc(
      'DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem',
      `<DropdownMenu @action="console.log">
  <DropdownMenuTrigger>Arrange</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem value="Field">Field</DropdownMenuItem>
    <DropdownMenuItem value="Battle">Battle</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
    ),
  },
  {
    id: 'field',
    name: 'Field',
    description:
      'Accessible form field wrapper combining FieldLabel, control, FieldDescription, and FF7 red FieldError alerts.',
    ...demo('FieldDemo'),
    gettingStarted: sfc(
      'Field, FieldLabel, FieldDescription, FieldError, Input',
      `<Field>
  <FieldLabel for="name">Character Name</FieldLabel>
  <Input id="name" default-value="Cloud" />
  <FieldDescription>Displayed in battle menus.</FieldDescription>
</Field>`,
    ),
  },
  {
    id: 'hover-card',
    name: 'Hover Card',
    description: 'Preview popup that opens an overlapping FF7 inspection window on link hover or focus.',
    ...demo('HoverCardDemo'),
    gettingStarted: sfc(
      'HoverCard, HoverCardTrigger, HoverCardContent',
      `<HoverCard>
  <HoverCardTrigger href="#buster-sword">Buster Sword</HoverCardTrigger>
  <HoverCardContent>
    Attack +18 · Materia Slots: 2 Linked
  </HoverCardContent>
</HoverCard>`,
    ),
  },
  {
    id: 'input',
    name: 'Input',
    description:
      'Mirrors FF7 Name Entry: transparent field directly on the window gradient with segmented periwinkle underline dashes.',
    ...demo('InputDemo'),
    gettingStarted: sfc(
      'Input, Label',
      `<Label for="hero-name">Please enter a name.</Label>
<Input id="hero-name" v-model="name" />`,
      `import { ref } from 'vue';\n\nconst name = ref('Cloud');`,
    ),
  },
  {
    id: 'input-group',
    name: 'Input Group',
    description: 'Name Entry underline input paired with prefix/suffix text addons and action buttons.',
    ...demo('InputGroupDemo'),
    gettingStarted: sfc(
      'InputGroup, InputGroupAddon, Input, Button',
      `<InputGroup>
  <InputGroupAddon>GIL</InputGroupAddon>
  <Input default-value="1500" />
  <Button size="sm">Max</Button>
</InputGroup>`,
    ),
  },
  {
    id: 'input-otp',
    name: 'Input OTP',
    description: 'Segmented verification code input styled after FF7 Name Entry periwinkle character dashes.',
    ...demo('InputOTPDemo'),
    gettingStarted: sfc(
      'InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator',
      `<InputOTP :max-length="6" pattern="digits" aria-label="Code" @complete="submit">
  <InputOTPGroup>
    <InputOTPSlot :index="0" />
    <InputOTPSlot :index="1" />
    <InputOTPSlot :index="2" />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot :index="3" />
    <InputOTPSlot :index="4" />
    <InputOTPSlot :index="5" />
  </InputOTPGroup>
</InputOTP>`,
    ),
  },
  {
    id: 'menubar',
    name: 'Menubar',
    description: 'Horizontal top command bar with keyboard-linked dropdown menus and FF7 hand selection.',
    ...demo('MenubarDemo'),
    gettingStarted: sfc(
      'Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem, MenubarSeparator',
      `<Menubar>
  <MenubarMenu @action="console.log">
    <MenubarTrigger>Item</MenubarTrigger>
    <MenubarContent>
      <MenubarItem value="Use">Use</MenubarItem>
      <MenubarSeparator />
      <MenubarItem value="Key Items">Key Items</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`,
    ),
  },
  {
    id: 'navigation-menu',
    name: 'Navigation Menu',
    description:
      'Top FF7 command navigation bar with rich dropdown panels, straddling pixel hand cursors, and Escape dismiss.',
    ...demo('NavigationMenuDemo'),
    gettingStarted: sfc(
      'NavigationMenu, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink',
      `<NavigationMenu>
  <NavigationMenuItem value="party">
    <NavigationMenuTrigger>Party</NavigationMenuTrigger>
    <NavigationMenuContent>
      <NavigationMenuLink href="#status">Status</NavigationMenuLink>
    </NavigationMenuContent>
  </NavigationMenuItem>
</NavigationMenu>`,
    ),
  },
  {
    id: 'pagination',
    name: 'Pagination',
    description: 'Page navigator with pixel-crisp Prev/Next arrows, ellipsis collapsing, and active cyan highlight.',
    ...demo('PaginationDemo'),
    gettingStarted: sfc(
      'Pagination',
      `<Pagination v-model:page="page" :page-count="10" />`,
      `import { ref } from 'vue';\n\nconst page = ref(1);`,
    ),
  },
  {
    id: 'popover',
    name: 'Popover',
    description: 'Anchored overlapping bevel window with focus management and outside-click dismiss.',
    ...demo('PopoverDemo'),
    gettingStarted: sfc(
      'Popover, PopoverTrigger, PopoverContent, PopoverTitle, PopoverDescription, PopoverClose',
      `<Popover>
  <PopoverTrigger>Inspect Item</PopoverTrigger>
  <PopoverContent>
    <PopoverTitle>Phoenix Down</PopoverTitle>
    <PopoverDescription>Restores life.</PopoverDescription>
    <PopoverClose>Close</PopoverClose>
  </PopoverContent>
</Popover>`,
    ),
  },
  {
    id: 'progress',
    name: 'Progress',
    description: 'FF7 HP/MP glowing underlines and 3px metallic-cased EXP, Limit, and ATB progress bars.',
    ...demo('ProgressDemo'),
    gettingStarted: sfc(
      'Progress, Gauge',
      `<Gauge variant="hp" label="HP" :value="2345" :max="2345" />
<Progress variant="exp" label="next level" :value="68" />
<Progress variant="limit" label="Limit" :value="68" />`,
    ),
  },
  {
    id: 'radio-group',
    name: 'Radio Group',
    description: 'Vertical or horizontal choice list with the gloved hand cursor marking the selected choice.',
    ...demo('RadioGroupDemo'),
    gettingStarted: sfc(
      'RadioGroup, RadioGroupItem',
      `<RadioGroup orientation="horizontal" default-value="recommended">
  <RadioGroupItem value="active">Active</RadioGroupItem>
  <RadioGroupItem value="recommended">Recommended</RadioGroupItem>
  <RadioGroupItem value="wait">Wait</RadioGroupItem>
</RadioGroup>`,
    ),
  },
  {
    id: 'resizable',
    name: 'Resizable',
    description:
      'Flush two-pane FF7 window layout with a draggable 10px double-ridge metallic seam and keyboard arrow resizing.',
    ...demo('ResizableDemo'),
    gettingStarted: sfc(
      'ResizablePanelGroup',
      `<ResizablePanelGroup :default-split="42">
  <div>Left pane</div>
  <div>Right pane</div>
</ResizablePanelGroup>`,
    ),
  },
  {
    id: 'select',
    name: 'Select',
    description: 'Floating overlapping popup menu modeled on FF7 Item Arrange.',
    ...demo('SelectDemo'),
    gettingStarted: sfc(
      'Select, SelectTrigger, SelectValue, SelectContent, SelectItem',
      `<Select default-value="field">
  <SelectTrigger aria-label="Arrange">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="field">Field</SelectItem>
    <SelectItem value="battle">Battle</SelectItem>
    <SelectItem value="type">Type</SelectItem>
  </SelectContent>
</Select>`,
    ),
  },
  {
    id: 'separator',
    name: 'Separator',
    description: 'Horizontal or vertical metallic silver bevel divider.',
    ...demo('SeparatorDemo'),
    gettingStarted: sfc('Separator', `<Separator />\n<Separator orientation="vertical" />`),
  },
  {
    id: 'skeleton',
    name: 'Skeleton',
    description:
      'Recessed blue-trough loading placeholder with subtle Mako shimmer for pending portraits, stats, and list rows.',
    ...demo('SkeletonDemo'),
    gettingStarted: sfc(
      'Skeleton, Window',
      `<Window>
  <Skeleton :width="94" :height="104" />
  <Skeleton width="60%" :height="22" />
</Window>`,
    ),
  },
  {
    id: 'slider',
    name: 'Slider',
    description: 'Config-accurate translucent slate rail with pixel-extracted flush metallic block thumb.',
    ...demo('SliderDemo'),
    gettingStarted: sfc(
      'Slider',
      `<Slider
  v-model="speed"
  aria-label="Battle speed"
  min-label="Fast"
  max-label="Slow"
/>`,
      `import { ref } from 'vue';\n\nconst speed = ref(52);`,
    ),
  },
  {
    id: 'spinner',
    name: 'Spinner',
    description:
      'Stepped 3-orb Materia loading indicator with accessible status role for pending actions and save operations.',
    ...demo('SpinnerDemo'),
    gettingStarted: sfc('Spinner', `<Spinner label="Loading save data" />`),
  },
  {
    id: 'switch',
    name: 'Switch',
    description: 'Config-style binary toggle (Mono / Stereo, Initial / Memory).',
    ...demo('SwitchDemo'),
    gettingStarted: sfc(
      'Switch',
      `<Switch
  v-model="stereo"
  aria-label="Sound"
  off-label="Mono"
  on-label="Stereo"
/>`,
      `import { ref } from 'vue';\n\nconst stereo = ref(true);`,
    ),
  },
  {
    id: 'table',
    name: 'Table',
    description: 'Inventory and stat table with cyan headers, Reactor7 labels, and tabular bitmap numeric columns.',
    ...demo('TableDemo'),
    gettingStarted: sfc(
      'Table, TableHeader, TableBody, TableRow, TableHead, TableCell',
      `<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Item</TableHead>
      <TableHead numeric>Qty</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Hi-Potion</TableCell>
      <TableCell numeric>52</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
    ),
  },
  {
    id: 'tabs',
    name: 'Tabs',
    description: 'Tabbed header bar and panel modeled on FF7 Item / Use / Key Items.',
    ...demo('TabsDemo'),
    gettingStarted: sfc(
      'Tabs, TabsList, Tab, TabsPanel',
      `<Tabs default-value="use">
  <TabsList aria-label="Item tabs">
    <Tab value="use">Use</Tab>
    <Tab value="key">Key Items</Tab>
  </TabsList>
  <TabsPanel value="use">Hi-Potion : 52</TabsPanel>
  <TabsPanel value="key">Lunar Harp</TabsPanel>
</Tabs>`,
    ),
  },
  {
    id: 'textarea',
    name: 'Textarea',
    description: 'Multi-line text input with Name Entry ruled periwinkle lines.',
    ...demo('TextareaDemo'),
    gettingStarted: sfc(
      'Textarea, Label',
      `<Label for="note">Field Note</Label>
<Textarea id="note" v-model="note" placeholder="Write a message..." />`,
      `import { ref } from 'vue';\n\nconst note = ref('');`,
    ),
  },
  {
    id: 'toast',
    name: 'Toast',
    description: 'Timed floating field notification banner with optional action, pause-on-hover, and promise helpers.',
    ...demo('ToastDemo'),
    gettingStarted: sfc(
      'Toaster, createToaster, Button',
      `<Button @click="toaster('Received &quot;Sniper CR&quot; !')">Show Toast</Button>
<Button @click="toaster.promise(load(), { loading: 'Loading...', success: 'Loaded!' })">Promise Toast</Button>
<Toaster :toaster="toaster" />`,
      `\nconst toaster = createToaster();\nconst load = () => new Promise((resolve) => setTimeout(resolve, 2000));`,
    ),
  },
  {
    id: 'toggle',
    name: 'Toggle',
    description: 'Selectable inline toggle and ToggleGroup with gloved cursor indicator.',
    ...demo('ToggleDemo'),
    gettingStarted: sfc(
      'Toggle, ToggleGroup',
      `<ToggleGroup multiple :default-value="['restore']">
  <Toggle value="restore">restore</Toggle>
  <Toggle value="attack">attack</Toggle>
</ToggleGroup>`,
    ),
  },
  {
    id: 'tooltip',
    name: 'Tooltip',
    description: 'Compact floating hint window on hover and focus.',
    ...demo('TooltipDemo'),
    gettingStarted: sfc(
      'Tooltip, TooltipTrigger, TooltipContent, Button',
      `<Tooltip>
  <TooltipTrigger as-child>
    <Button>Cure3</Button>
  </TooltipTrigger>
  <TooltipContent>Restores HP to all allies</TooltipContent>
</Tooltip>`,
    ),
  },
  {
    id: 'window',
    name: 'Window',
    description:
      'The signature FF7 menu window: blue four-corner gradient with a metallic bevel border, plus compact, flush, badge, and custom-color options.',
    ...demo('WindowDemo'),
    gettingStarted: sfc(
      'Window',
      `<Window>Cloud has learned a new Limit Break.</Window>
<Window badge>Status</Window>
<Window :corners="['#400080', '#200060', '#100040', '#000010']">Custom colors</Window>`,
    ),
  },
  {
    id: 'banner',
    name: 'Banner',
    description: 'Centered field message window for location names and item pickups, announced to screen readers.',
    ...demo('BannerDemo'),
    gettingStarted: sfc('Banner', `<Banner>Sector 7 Slums</Banner>`),
  },
  {
    id: 'character-card',
    name: 'Character Card',
    description:
      'Party member row with portrait, level, HP and MP gauges, and optional EXP and Limit bars, like the main menu.',
    ...demo('CharacterCardDemo'),
    gettingStarted: sfc(
      'CharacterCard',
      `<CharacterCard
  name="Cloud"
  :level="36"
  :hp="1756"
  :max-hp="1756"
  :mp="263"
  :max-mp="263"
  :limit-percent="100"
  portrait="/portraits/cloud.png"
/>`,
    ),
  },
  {
    id: 'counter',
    name: 'Counter',
    description: 'Compact Time and Gil style readout window with labelled, tabular numeric values.',
    ...demo('CounterDemo'),
    gettingStarted: sfc(
      'Counter',
      `<Counter :items="[{ label: 'Time', value: '30:30' }, { label: 'Gil', value: 47957 }]" />`,
    ),
  },
  {
    id: 'cursor',
    name: 'Cursor',
    description: 'The pixel-extracted FF7 gloved hand cursor, with an optional stepped bob, for custom menus.',
    ...demo('CursorDemo'),
    gettingStarted: sfc('Cursor', `<span><Cursor /> Item</span>`),
  },
  {
    id: 'dialog-box',
    name: 'Dialog Box',
    description: 'Field dialogue window with a speaker name and optional typewriter text reveal.',
    ...demo('DialogBoxDemo'),
    gettingStarted: sfc('DialogBox', `<DialogBox speaker="Tifa" text="Cloud, you made it!" typewriter />`),
  },
  {
    id: 'gauge',
    name: 'Gauge',
    description:
      'HP, MP, EXP, Limit, and ATB gauges with numeric readouts, low-HP warning colors, and full-gauge shimmer.',
    ...demo('GaugeDemo'),
    gettingStarted: sfc(
      'Gauge',
      `<Gauge variant="hp" label="HP" :value="1756" :max="2345" />
<Gauge variant="limit" label="LIMIT" :value="100" />`,
    ),
  },
  {
    id: 'label',
    name: 'Label',
    description: 'Cyan form label that names a control by id, used with Input, Textarea, Switch, and others.',
    ...demo('LabelDemo'),
    gettingStarted: sfc(
      'Label, Input',
      `<Label for="name">Name</Label>
<Input id="name" v-model="name" />`,
      `import { ref } from 'vue';\n\nconst name = ref('Cloud');`,
    ),
  },
  {
    id: 'stat-table',
    name: 'Stat Table',
    description: 'Status screen stat list with tabular values and yellow or red change indicators.',
    ...demo('StatTableDemo'),
    gettingStarted: sfc(
      'StatTable',
      `<StatTable :rows="[{ label: 'Strength', value: 63, delta: 5 }, { label: 'Vitality', value: 48, delta: -2 }]" />`,
    ),
  },
  {
    id: 'sound',
    name: 'Sound',
    description:
      'Menu sound effects: SoundProvider enables them for its children, useSound() toggles them, and playSound() plays one.',
    ...demo('SoundDemo'),
    gettingStarted: sfc(
      'SoundProvider, Button, playSound',
      `<SoundProvider>
  <Button>Confirm</Button>
  <Button :sound="false" @click="playSound('save')">Save</Button>
</SoundProvider>`,
    ),
  },
];

export const DOCS: DocEntry[] = [...ENTRIES].sort((a, b) => a.name.localeCompare(b.name));
