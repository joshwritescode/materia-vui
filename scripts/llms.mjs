// Renders llms.txt, llms-full.txt and one Markdown page per component, following
// https://llmstxt.org. The content comes from the playground registry (descriptions,
// usage snippets, demo sources), the README (setup guide), and the components'
// TypeScript types via vue-component-meta (props, events, slots).
import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { createChecker } from 'vue-component-meta';

export const SITE_URL = 'https://joshwritescode.github.io/materia-vui/';
const PKG = '@joshbrowndev/materia-vui';

/** Components whose page can't be found from the name alone (null: no page). */
const PAGE_OVERRIDES = { Tab: 'Tabs' };

/** Components defined in .ts files rather than .vue files: [export name, file]. */
const TS_COMPONENTS = [['SoundProvider', 'src/composables/sound.ts']];

/**
 * @typedef {object} ComponentExport
 * @property {string} name Component name (its file name for .vue components).
 * @property {string} file Path from the repo root.
 * @property {string[]} aliases Other names it's exported under (e.g. Sheet for Drawer).
 * @property {string} [exportName] Named export, for components defined in .ts files.
 */

/**
 * Exported components, with aliases folded into the component they point to.
 * @param {string} root
 * @returns {ComponentExport[]}
 */
export function readComponentExports(root) {
  const index = readFileSync(resolve(root, 'src/index.ts'), 'utf8');
  /** @type {Map<string, ComponentExport>} */
  const byFile = new Map();
  for (const [, name, file] of index.matchAll(/export \{ default as (\w+) \} from '\.\/components\/(\w+)\.vue'/g)) {
    if (!byFile.has(file)) byFile.set(file, { name: file, file: `src/components/${file}.vue`, aliases: [] });
    if (name !== file) byFile.get(file).aliases.push(name);
  }
  const components = [...byFile.values()];
  for (const [name, file] of TS_COMPONENTS) components.push({ name, file, exportName: name, aliases: [] });
  return components;
}

/**
 * Map each component to the doc entry whose name is its longest prefix (Accordion -> AccordionItem).
 * @param {{ id: string, name: string }[]} docs
 * @param {ComponentExport[]} components
 */
export function assignComponents(docs, components) {
  /** @type {Map<string, ComponentExport[]>} */
  const pages = new Map(docs.map((d) => [d.id, []]));
  /** @type {ComponentExport[]} */
  const other = [];
  const keyed = docs.map((d) => ({ id: d.id, key: d.name.replace(/\s+/g, '') }));
  for (const c of components) {
    let id;
    if (c.name in PAGE_OVERRIDES) {
      const target = PAGE_OVERRIDES[c.name];
      id = target === null ? undefined : keyed.find((k) => k.key === target)?.id;
    } else {
      id = keyed.filter((k) => c.name.startsWith(k.key)).sort((a, b) => b.key.length - a.key.length)[0]?.id;
    }
    (id ? pages.get(id) : other).push(c);
  }
  return { pages, other };
}

const clean = (type) =>
  type
    .replace(/\s*\|\s*undefined\b/g, '')
    .replace(/\s+/g, ' ')
    .trim();
const cell = (text) => (text ?? '').replace(/\|/g, '\\|').replace(/\n+/g, ' ').trim();
const code = (text) => (text ? `\`${cell(text)}\`` : '');
const fence = (lang, text) => `\`\`\`${lang}\n${text.trim()}\n\`\`\``;

/**
 * Exported one-line type aliases in the library (ButtonVariant, WindowCorners, ...), so a
 * prop typed with one can show its definition instead of a name the reader can't see.
 */
export function readTypeAliases(root) {
  const aliases = new Map();
  const dir = resolve(root, 'src');
  for (const entry of readdirSync(dir, { recursive: true })) {
    const file = String(entry);
    if (!/\.(ts|vue)$/.test(file)) continue;
    const text = readFileSync(join(dir, file), 'utf8');
    for (const [, name, definition] of text.matchAll(/^export type (\w+) = ([^;\n]+);$/gm)) {
      // Skip aliases computed from code (keyof typeof ...); those are expanded by the schema.
      if (!/\b(keyof|typeof)\b/.test(definition)) aliases.set(name, definition.trim());
    }
  }
  return aliases;
}

/** A prop's type, with type aliases replaced by their definition or literal members. */
function propType(prop, aliases) {
  const named = clean(prop.type);
  if (aliases.has(named)) return aliases.get(named);
  const schema = prop.schema;
  if (schema && typeof schema === 'object' && schema.kind === 'enum' && Array.isArray(schema.schema)) {
    const members = schema.schema.filter((m) => typeof m === 'string' && m !== 'undefined');
    if (members.length === 2 && members.includes('true') && members.includes('false')) return 'boolean';
    if (members.length && members.every((m) => /^(".*"|'.*'|true|false|-?\d+(\.\d+)?)$/.test(m))) {
      return members.join(' | ');
    }
  }
  return clean(prop.type);
}

function table(head, rows) {
  if (!rows.length) return '';
  return [
    `| ${head.join(' | ')} |`,
    `| ${head.map(() => '---').join(' | ')} |`,
    ...rows.map((r) => `| ${r.join(' | ')} |`),
  ].join('\n');
}

/** API reference for one component: props, events and slots tables. */
export function renderApi(component, meta, { level = 3, aliases = new Map() } = {}) {
  const parts = [`${'#'.repeat(level)} ${component.name}`];
  if (component.aliases.length) parts.push(`Also exported as ${component.aliases.map((a) => `\`${a}\``).join(', ')}.`);
  const props = meta.props.filter((p) => !p.global);
  const propRows = props.map((p) => [
    code(p.name) + (p.required ? ' (required)' : ''),
    code(propType(p, aliases)),
    p.default !== undefined && p.default !== 'undefined' ? code(p.default) : '',
    cell(p.description),
  ]);
  const eventRows = meta.events.map((e) => [code(e.name), code(e.type === '[]' ? '' : e.type), cell(e.description)]);
  const slotRows = meta.slots.map((s) => [
    code(s.name),
    s.type && s.type !== 'any' && s.type !== '{}' ? code(s.type) : '',
    cell(s.description),
  ]);
  if (propRows.length) parts.push('Props:', table(['Prop', 'Type', 'Default', 'Description'], propRows));
  if (eventRows.length) parts.push('Events:', table(['Event', 'Payload', 'Description'], eventRows));
  if (slotRows.length) parts.push('Slots:', table(['Slot', 'Slot props', 'Description'], slotRows));
  if (!propRows.length && !eventRows.length && !slotRows.length) parts.push('No props, events or slots of its own.');
  return parts.join('\n\n');
}

/** The README's user-facing sections (Install through Themes), as the setup guide. */
export function readGuide(root) {
  const readme = readFileSync(resolve(root, 'README.md'), 'utf8');
  const start = readme.indexOf('## Install');
  const end = readme.indexOf('## Development');
  if (start < 0 || end < 0) throw new Error('README.md: expected "## Install" ... "## Development" sections');
  return readme.slice(start, end).trim();
}

/**
 * Render every file. `docs` are the playground registry entries, `sources` maps a doc id
 * to its demo's .vue source, and `getMeta` returns vue-component-meta output for a component.
 * Returns a Map of output path -> content.
 */
export function renderLlms({ docs, sources, components, getMeta, aliases, guide, description, version }) {
  const { pages, other } = assignComponents(docs, components);
  const files = new Map();
  const url = (path) => new URL(path, SITE_URL).href;

  for (const doc of docs) {
    const apis = pages.get(doc.id).map((c) => renderApi(c, getMeta(c), { aliases }));
    const body = [
      `# ${doc.name}`,
      `> ${doc.description}`,
      `Part of ${PKG} ${version}. Live demo: ${url(`?c=${doc.id}`)}`,
      '## Usage',
      fence('vue', doc.gettingStarted),
      ...(apis.length ? ['## API', ...apis] : []),
      '## Example',
      fence('vue', sources.get(doc.id)),
    ];
    files.set(`components/${doc.id}.md`, `${body.join('\n\n')}\n`);
  }

  // Components without a playground page of their own, if any.
  if (other.length) {
    const otherBody = [
      '# Other components',
      `> Components and providers in ${PKG} that don't have their own playground page.`,
      ...other.map((c) => renderApi(c, getMeta(c), { level: 2, aliases })),
    ];
    files.set('components/other.md', `${otherBody.join('\n\n')}\n`);
  }

  files.set('guide.md', `# Getting started with ${PKG}\n\n${guide}\n`);

  const index = [
    '# materia-vui',
    `> ${description}`,
    [
      `Install with \`npm install ${PKG}\` (current version ${version}; \`vue\` ^3.5 is a peer dependency),`,
      `import \`${PKG}/styles.css\` once, and add \`class="mako-root"\` to \`<body>\`.`,
      'Components are imported by name from the package. Stateful components support `v-model`',
      'with `default-*` props for uncontrolled use, and are built on Reka UI primitives for',
      'keyboard navigation and ARIA semantics.',
    ].join('\n'),
    '## Docs',
    `- [Getting started](${url('guide.md')}): install, setup, sound effects, toasts and themes`,
    '## Components',
    [
      ...docs.map((d) => `- [${d.name}](${url(`components/${d.id}.md`)}): ${d.description}`),
      ...(other.length
        ? [`- [Other components](${url('components/other.md')}): ${other.map((c) => c.name).join(', ')}`]
        : []),
    ].join('\n'),
    '## Optional',
    [
      `- [Full documentation](${url('llms-full.txt')}): every page above in one file`,
      `- [Playground](${SITE_URL}): live demos of every component`,
      '- [Source](https://github.com/joshwritescode/materia-vui)',
    ].join('\n'),
  ];
  files.set('llms.txt', `${index.join('\n\n')}\n`);

  const full = [
    files.get('guide.md'),
    ...docs.map((d) => files.get(`components/${d.id}.md`)),
    ...(files.has('components/other.md') ? [files.get('components/other.md')] : []),
  ];
  files.set('llms-full.txt', full.join('\n---\n\n'));
  return files;
}

/** vue-component-meta checker for the library, returning metadata by component. */
export function createMetaReader(root) {
  const checker = createChecker(resolve(root, 'tsconfig.json'), {
    forceUseTs: true,
    schema: { ignore: [] },
    printer: { newLine: 1 },
  });
  return (component) => checker.getComponentMeta(resolve(root, component.file), component.exportName);
}
