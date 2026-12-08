<script setup lang="ts">
import { computed } from 'vue';
import { Button } from '@joshbrowndev/materia-vui';

type TokenKind = 'plain' | 'comment' | 'string' | 'keyword' | 'tag' | 'attr' | 'number' | 'punct';
interface Token {
  kind: TokenKind;
  text: string;
}

const props = withDefaults(
  defineProps<{ code: string; filename?: string; showLineNumbers?: boolean; copyable?: boolean }>(),
  { filename: 'example.vue', showLineNumbers: true, copyable: true },
);
const emit = defineEmits<{ copy: [] }>();

const KEYWORDS = new Set([
  'import',
  'from',
  'export',
  'default',
  'const',
  'let',
  'var',
  'function',
  'return',
  'if',
  'else',
  'true',
  'false',
  'null',
  'undefined',
  'new',
  'type',
  'interface',
  'setup',
  'lang',
  'template',
  'script',
  'npm',
  'pnpm',
  'yarn',
  'install',
]);

const TOKEN_RE =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`|<\/?[A-Z][A-Za-z0-9.]*|<\/?[a-z][a-z0-9-]*|\b[A-Za-z_][A-Za-z0-9_:.-]*(?==)|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b|[{}()[\].,:;<>/?=+@-]+)/g;

function tokenizeLine(line: string): Token[] {
  const tokens: Token[] = [];
  let last = 0;
  TOKEN_RE.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = TOKEN_RE.exec(line)) !== null) {
    if (match.index > last) tokens.push({ kind: 'plain', text: line.slice(last, match.index) });
    const text = match[0];
    let kind: TokenKind = 'plain';
    if (text.startsWith('//') || text.startsWith('/*') || text.startsWith('<!--')) {
      kind = 'comment';
    } else if (text.startsWith("'") || text.startsWith('"') || text.startsWith('`')) {
      kind = 'string';
    } else if (text.startsWith('<') && text.length > 1 && /[A-Za-z]/.test(text[text.startsWith('</') ? 2 : 1] ?? '')) {
      // Split '<' or '</' from the tag name for crisp coloring.
      const prefixLen = text.startsWith('</') ? 2 : 1;
      tokens.push({ kind: 'punct', text: text.slice(0, prefixLen) });
      tokens.push({ kind: 'tag', text: text.slice(prefixLen) });
      last = match.index + text.length;
      continue;
    } else if (KEYWORDS.has(text)) {
      kind = 'keyword';
    } else if (/^\d/.test(text)) {
      kind = 'number';
    } else if (/^[A-Za-z_]/.test(text) && line[match.index + text.length] === '=') {
      kind = 'attr';
    } else if (/^[{}()[\].,:;<>/?=+@-]+$/.test(text)) {
      kind = 'punct';
    }
    tokens.push({ kind, text });
    last = match.index + text.length;
  }
  if (last < line.length) tokens.push({ kind: 'plain', text: line.slice(last) });
  return tokens;
}

const lines = computed(() =>
  props.code
    .trimEnd()
    .split('\n')
    .map((l) => (l.length ? tokenizeLine(l) : null)),
);
</script>

<template>
  <div class="docs-code-card">
    <div class="docs-code-topbar">
      <span class="docs-code-filename">{{ filename }}</span>
      <Button v-if="copyable" :sound="false" @click="emit('copy')">Copy</Button>
    </div>
    <pre
      class="docs-code"
    ><code><div v-for="(tokens, i) in lines" :key="i" class="docs-code-line"><span v-if="showLineNumbers" class="docs-code-ln" aria-hidden="true">{{ i + 1 }}</span><span class="docs-code-content"><template v-if="tokens"><span v-for="(tok, j) in tokens" :key="j" :class="`docs-tok-${tok.kind}`">{{ tok.text }}</span></template><template v-else>&nbsp;</template></span></div></code></pre>
  </div>
</template>
