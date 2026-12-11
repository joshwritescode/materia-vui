// Writes llms.txt, llms-full.txt and per-component Markdown into the playground build,
// so GitHub Pages serves them next to the playground. Run after the playground build
// (`vp build --config playground/vite.config.ts`).
// The registry uses import.meta.glob, so it's loaded through Vite's SSR module loader.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { createMetaReader, readComponentExports, readGuide, readTypeAliases, renderLlms } from './llms.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = resolve(root, process.argv[2] ?? 'playground/dist');

const server = await createServer({
  configFile: resolve(root, 'playground/vite.config.ts'),
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
  // Only modules are loaded, so skip the dev server's dependency pre-bundling scan.
  optimizeDeps: { noDiscovery: true, entries: [] },
  logLevel: 'error',
});
try {
  const { DOCS } = await server.ssrLoadModule('/src/registry.ts');
  const sources = new Map(await Promise.all(DOCS.map(async (d) => [d.id, await d.loadSource()])));
  const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));

  const files = renderLlms({
    docs: DOCS,
    sources,
    components: readComponentExports(root),
    getMeta: createMetaReader(root),
    aliases: readTypeAliases(root),
    guide: readGuide(root),
    description: pkg.description,
    version: pkg.version,
  });
  for (const [path, content] of files) {
    const file = resolve(outDir, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, content);
  }
  console.log(`llms: wrote ${files.size} files to ${outDir}`);
} finally {
  await server.close();
}
