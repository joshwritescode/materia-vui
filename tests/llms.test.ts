// @vitest-environment node
import { beforeAll, describe, expect, it } from 'vite-plus/test';
import { fileURLToPath } from 'node:url';
import { DOCS } from '../playground/src/registry';
import {
  SITE_URL,
  assignComponents,
  createMetaReader,
  readComponentExports,
  readGuide,
  readTypeAliases,
  renderLlms,
} from '../scripts/llms.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const components = readComponentExports(root);
let files: Map<string, string>;

beforeAll(async () => {
  const sources = new Map(await Promise.all(DOCS.map(async (d) => [d.id, await d.loadSource()] as const)));
  files = renderLlms({
    docs: DOCS,
    sources,
    components,
    getMeta: createMetaReader(root),
    aliases: readTypeAliases(root),
    guide: readGuide(root),
    description: 'A test description.',
    version: '0.0.0',
  });
}, 120_000);

describe('llms.txt', () => {
  it('links a page for every playground component, and every link resolves', () => {
    const index = files.get('llms.txt')!;
    for (const doc of DOCS) expect(index).toContain(`(${SITE_URL}components/${doc.id}.md)`);
    const links = [...index.matchAll(/\]\((https:\/\/[^)]+)\)/g)].map((m) => m[1]);
    for (const link of links.filter((l) => l.startsWith(SITE_URL) && l !== SITE_URL)) {
      expect(files.has(link.slice(SITE_URL.length)), link).toBe(true);
    }
  });

  it('documents every exported component exactly once', () => {
    const headings = [...files.entries()]
      .filter(([path]) => path.startsWith('components/'))
      .flatMap(([, text]) => [...text.matchAll(/^#{2,3} (\w+)$/gm)].map((m) => m[1]));
    for (const c of components)
      expect(
        headings.filter((h) => h === c.name),
        c.name,
      ).toHaveLength(1);
  });

  it('puts each component on its own page', () => {
    const { pages, other } = assignComponents(DOCS, components);
    const names = (id: string) => pages.get(id)!.map((c) => c.name);
    expect(names('accordion')).toEqual(expect.arrayContaining(['Accordion', 'AccordionItem']));
    expect(names('alert')).not.toContain('AlertDialog');
    expect(names('tabs')).toContain('Tab');
    expect(names('dialog')).not.toContain('DialogBox');
    expect(names('dialog-box')).toEqual(['DialogBox']);
    expect(names('sound')).toEqual(['SoundProvider']);
    // Every component has a playground page, so nothing is left for "Other components".
    expect(other).toEqual([]);
    expect(files.has('components/other.md')).toBe(false);
    // Aliases are listed with the component they point to, not as separate entries.
    expect(components.find((c) => c.name === 'Drawer')!.aliases).toContain('Sheet');
  });

  it('shows prop types, defaults and descriptions from the source', () => {
    const button = files.get('components/button.md')!;
    expect(button).toContain("| `variant` | `'window' \\| 'ghost' \\| 'destructive'` | `\"window\"` |");
    expect(button).toContain('Override click sound effect');
    expect(files.get('components/window.md')).toContain('`readonly [tl: string, tr: string, bl: string, br: string]`');
    expect(files.get('llms-full.txt')).not.toContain('| `undefined` |');
  });

  it('includes the setup guide and the full text', () => {
    expect(files.get('guide.md')).toContain('npm install @joshbrowndev/materia-vui');
    const full = files.get('llms-full.txt')!;
    for (const doc of DOCS) expect(full).toContain(`# ${doc.name}\n`);
  });
});
