// Bundles the framework-agnostic materia-ui CSS (fonts + sprites) together with
// the small Vue-adapter stylesheet into dist/styles.css. `vp pack` runs it from the
// build:prepare hook in vite.config.ts.
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const cssDist = dirname(require.resolve('@bruceblay/materia-ui-css/mako.css'));
const outDist = resolve(root, 'dist');

mkdirSync(outDist, { recursive: true });
const mako = readFileSync(resolve(cssDist, 'mako.css'), 'utf8');
const adapter = readFileSync(resolve(root, 'src/styles/vue-adapter.css'), 'utf8');
const css = `${mako}\n\n${adapter}`;
writeFileSync(resolve(outDist, 'styles.css'), css);

// Copy only the font files the stylesheet references, plus the font licenses.
const fontsSrc = resolve(cssDist, 'fonts');
const fontsOut = resolve(outDist, 'fonts');
rmSync(fontsOut, { recursive: true, force: true });
if (existsSync(fontsSrc)) {
  mkdirSync(fontsOut, { recursive: true });
  const used = new Set([...css.matchAll(/url\(\s*['"]?(?:\.\/)?fonts\/([^'")?#]+)/g)].map((m) => m[1]));
  const licenses = readdirSync(fontsSrc).filter((f) => /\.txt$/i.test(f));
  for (const file of [...used, ...licenses]) {
    if (!existsSync(resolve(fontsSrc, file))) throw new Error(`styles.css references missing font: ${file}`);
    copyFileSync(resolve(fontsSrc, file), resolve(fontsOut, file));
  }
  console.log(`Copied fonts: ${[...used].join(', ')}`);
}
console.log('Wrote dist/styles.css');
