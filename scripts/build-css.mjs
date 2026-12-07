// Bundles the framework-agnostic materia-ui CSS (fonts + sprites) together with
// the small Vue-adapter stylesheet into dist/styles.css.
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(import.meta.url)
const cssDist = dirname(require.resolve('@bruceblay/materia-ui-css/mako.css'))
const outDist = resolve(root, 'dist')

mkdirSync(outDist, { recursive: true })
const mako = readFileSync(resolve(cssDist, 'mako.css'), 'utf8')
const adapter = readFileSync(resolve(root, 'src/styles/vue-adapter.css'), 'utf8')
writeFileSync(resolve(outDist, 'styles.css'), `${mako}\n\n${adapter}`)
if (existsSync(resolve(cssDist, 'fonts'))) {
  cpSync(resolve(cssDist, 'fonts'), resolve(outDist, 'fonts'), { recursive: true })
}
console.log('Wrote dist/styles.css')
