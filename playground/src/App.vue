<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import {
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Command,
  CommandItem,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SoundProvider,
  Switch,
  Tab,
  Tabs,
  TabsList,
  TabsPanel,
  Toaster,
  Window,
  createToaster,
  playSound,
} from '@joshbrowndev/materia-vui';
import CodeBlock from './CodeBlock.vue';
import WindowColorDialog from './WindowColorDialog.vue';
import { DOCS } from './registry';
import { STORAGE_KEY, THEME_PRESETS, loadSavedCorners, rgbToHex, type CornerColors } from './theme';

const INSTALL_CMD = 'npm install @joshbrowndev/materia-vui';

// ---- Active component (synced with ?c=) ----
const initialId = (() => {
  const c = new URLSearchParams(window.location.search).get('c');
  return DOCS.some((d) => d.id === c) ? (c as string) : DOCS[0].id;
})();
const activeId = ref(initialId);
const tab = ref<'preview' | 'code' | 'getting-started'>('preview');
const activeIndex = computed(() =>
  Math.max(
    0,
    DOCS.findIndex((d) => d.id === activeId.value),
  ),
);
const active = computed(() => DOCS[activeIndex.value]);
const prev = computed(() => DOCS[activeIndex.value - 1]);
const next = computed(() => DOCS[activeIndex.value + 1]);

// Demo source for the Code tab, loaded the first time it's opened for each component.
const sources = ref<Record<string, string>>({});
const activeSource = computed(() => sources.value[active.value.id]);
watch(
  [tab, active],
  async ([t, doc]) => {
    if (t !== 'code' || sources.value[doc.id] !== undefined) return;
    const text = await doc.loadSource();
    sources.value = { ...sources.value, [doc.id]: text };
  },
  { immediate: true },
);

const mainEl = ref<HTMLElement | null>(null);

function selectEntry(id: string) {
  if (id === activeId.value) return;
  playSound('confirm');
  activeId.value = id;
  tab.value = 'preview';
  const url = new URL(window.location.href);
  url.searchParams.set('c', id);
  window.history.replaceState(null, '', url);
  mainEl.value?.scrollTo?.({ top: 0 });
}

// ---- Window color theme ----
const saved = loadSavedCorners();
const themeId = ref(saved.themeId);
const corners = ref<CornerColors>(saved.corners);
const colorOpen = ref(false);

watch(
  corners,
  (c) => {
    const root = document.documentElement;
    root.removeAttribute('data-mako-theme');
    root.style.setProperty('--mako-win-tl', rgbToHex(c.tl));
    root.style.setProperty('--mako-win-tr', rgbToHex(c.tr));
    root.style.setProperty('--mako-win-bl', rgbToHex(c.bl));
    root.style.setProperty('--mako-win-br', rgbToHex(c.br));
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(c));
    } catch {
      // Ignore storage errors
    }
  },
  { immediate: true, deep: true },
);

function onThemeChange(id: string) {
  if (id === 'custom') {
    themeId.value = 'custom';
    colorOpen.value = true;
    return;
  }
  const preset = THEME_PRESETS.find((p) => p.id === id);
  if (!preset) return;
  themeId.value = id;
  corners.value = preset.corners;
}

function onCornersChange(value: CornerColors) {
  themeId.value = 'custom';
  corners.value = value;
}

function resetCorners() {
  onThemeChange('classic');
}

// ---- Audio ----
const sfxEnabled = ref(true);

// ---- Toasts / clipboard ----
const toaster = createToaster<string>();
async function copyText(text: string, message: string) {
  try {
    await navigator.clipboard.writeText(text);
    playSound('save');
    toaster.success(message);
  } catch {
    toaster.error('Clipboard unavailable');
  }
}

// ---- Search (Ctrl/Cmd+K) ----
const searchOpen = ref(false);
const searchQuery = ref('');
const searchResults = computed(() => {
  const q = searchQuery.value.trim().toLowerCase();
  if (!q) return DOCS;
  // Name matches first, then description matches.
  const byName = DOCS.filter((d) => d.name.toLowerCase().includes(q));
  const byDesc = DOCS.filter((d) => !byName.includes(d) && d.description.toLowerCase().includes(q));
  return [...byName, ...byDesc];
});
watch(searchOpen, (open) => {
  if (open) searchQuery.value = '';
});
function onSearchPick(id: string | null) {
  if (!id) return;
  searchOpen.value = false;
  selectEntry(id);
}
function onSearchEnter() {
  const first = searchResults.value[0];
  if (first) onSearchPick(first.id);
}

function onKeydown(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    searchOpen.value = !searchOpen.value;
  }
}
onMounted(() => window.addEventListener('keydown', onKeydown));
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown));

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);
const swatchCorners = computed(
  () =>
    [
      rgbToHex(corners.value.tl),
      rgbToHex(corners.value.tr),
      rgbToHex(corners.value.bl),
      rgbToHex(corners.value.br),
    ] as const,
);
</script>

<template>
  <SoundProvider v-model:enabled="sfxEnabled">
    <div class="docs-shell">
      <Window compact role="banner" class="docs-header">
        <div class="docs-brand">
          <span class="docs-brand-name">materia-vui</span>
          <Badge variant="cyan">{{ DOCS.length }} components</Badge>
        </div>

        <div class="docs-header-controls">
          <Button variant="ghost" class="docs-search-btn" @click="searchOpen = true">
            Search docs...
            <span class="docs-kbd-hint">{{ isMac ? '⌘K' : 'Ctrl K' }}</span>
          </Button>

          <div class="docs-theme-cluster">
            <Select :model-value="themeId" @update:model-value="onThemeChange(String($event))">
              <SelectTrigger class="docs-theme-select" aria-label="Window color theme">
                <SelectValue placeholder="Theme">
                  {{ THEME_PRESETS.find((p) => p.id === themeId)?.label ?? 'Custom' }}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem v-for="p in THEME_PRESETS" :key="p.id" :value="p.id">{{ p.label }}</SelectItem>
                <SelectItem value="custom">Custom Corners...</SelectItem>
              </SelectContent>
            </Select>
            <button
              type="button"
              class="mako-window docs-color-swatch"
              :style="{
                '--mako-win-tl': swatchCorners[0],
                '--mako-win-tr': swatchCorners[1],
                '--mako-win-bl': swatchCorners[2],
                '--mako-win-br': swatchCorners[3],
              }"
              aria-label="Customize window corner colors"
              title="Custom Corners"
              @click="colorOpen = true"
            />
          </div>

          <div class="docs-audio-group">
            <div class="docs-audio-item">
              <span class="docs-audio-label">SFX</span>
              <Switch v-model="sfxEnabled" aria-label="Sound effects" />
            </div>
          </div>

          <a
            class="docs-github-link mako-muted"
            href="https://github.com/joshwritescode/materia-vui"
            target="_blank"
            rel="noreferrer"
            >GitHub</a
          >
        </div>
      </Window>

      <div class="docs-body">
        <Window role="complementary" class="docs-sidebar">
          <div class="docs-nav-heading">Components</div>
          <nav class="docs-nav-list" aria-label="Components">
            <button
              v-for="d in DOCS"
              :key="d.id"
              type="button"
              class="docs-nav-item"
              :data-active="d.id === activeId ? 'true' : undefined"
              :aria-current="d.id === activeId ? 'page' : undefined"
              @pointerenter="d.id !== activeId && playSound('cursor')"
              @click="selectEntry(d.id)"
            >
              {{ d.name }}
            </button>
          </nav>
        </Window>

        <main ref="mainEl" class="docs-main">
          <Window class="docs-intro-window">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem><BreadcrumbLink href="#" @click.prevent>Docs</BreadcrumbLink></BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem><BreadcrumbLink href="#" @click.prevent>Components</BreadcrumbLink></BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem><BreadcrumbPage>{{ active.name }}</BreadcrumbPage></BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <h1 class="docs-title">{{ active.name }}</h1>
            <p class="docs-desc">{{ active.description }}</p>
          </Window>

          <div class="docs-tabs-wrap">
            <Tabs v-model="tab">
              <TabsList aria-label="Example view">
                <Tab value="preview">Preview</Tab>
                <Tab value="code">Code</Tab>
                <Tab value="getting-started">Getting Started</Tab>
              </TabsList>
              <TabsPanel value="preview" class="docs-stage-panel">
                <div class="docs-stage">
                  <component :is="active.Preview" :key="active.id" />
                </div>
              </TabsPanel>
              <TabsPanel value="code" class="docs-code-panel">
                <CodeBlock
                  v-if="activeSource !== undefined"
                  :code="activeSource"
                  :filename="active.file"
                  @copy="copyText(activeSource, 'Code copied to clipboard')"
                />
                <div v-else class="mako-muted">Loading source...</div>
              </TabsPanel>
              <TabsPanel value="getting-started" class="docs-code-panel">
                <CodeBlock
                  :code="active.gettingStarted"
                  :filename="`${active.name.replace(/\s+/g, '')}Example.vue`"
                  @copy="copyText(active.gettingStarted, 'Code copied to clipboard')"
                />
              </TabsPanel>
            </Tabs>
          </div>

          <Window compact class="docs-install-window">
            <div class="docs-section-label">Installation</div>
            <CodeBlock
              :code="INSTALL_CMD"
              filename="Terminal"
              :show-line-numbers="false"
              @copy="copyText(INSTALL_CMD, 'Install command copied')"
            />
          </Window>

          <div class="docs-pager">
            <Button v-if="prev" variant="ghost" @click="selectEntry(prev.id)">‹ {{ prev.name }}</Button>
            <span v-else />
            <Button v-if="next" variant="ghost" @click="selectEntry(next.id)">{{ next.name }} ›</Button>
          </div>
        </main>
      </div>
    </div>

    <Dialog v-model:open="searchOpen">
      <DialogContent style="width: min(480px, 92vw)">
        <DialogTitle>Search Documentation</DialogTitle>
        <DialogDescription class="mako-muted">Type to filter, then pick a component.</DialogDescription>
        <Input
          v-model="searchQuery"
          autofocus
          placeholder="Component name..."
          aria-label="Search components"
          @keydown.enter.prevent="onSearchEnter"
        />
        <div class="docs-search-results">
          <Command
            v-if="searchResults.length"
            :key="searchQuery"
            aria-label="Search results"
            :model-value="null"
            @update:model-value="onSearchPick"
          >
            <CommandItem v-for="d in searchResults" :key="d.id" :value="d.id">{{ d.name }}</CommandItem>
          </Command>
          <div v-else class="mako-muted">No matching components.</div>
        </div>
      </DialogContent>
    </Dialog>

    <WindowColorDialog
      v-model:open="colorOpen"
      :corners="corners"
      @change="onCornersChange"
      @reset="resetCorners"
      @copy-css="copyText($event, 'CSS copied to clipboard')"
    />

    <Toaster :toaster="toaster" />
  </SoundProvider>
</template>
