<script setup lang="ts">
import { computed, ref } from 'vue';
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  Slider,
  Window,
  useSound,
} from '@joshbrowndev/materia-vui';
import { cornersToCss, rgbToHex, type CornerColors, type CornerKey, type RgbColor } from './theme';

const props = defineProps<{ open: boolean; corners: CornerColors }>();
const emit = defineEmits<{
  'update:open': [open: boolean];
  change: [corners: CornerColors];
  reset: [];
  copyCss: [css: string];
}>();

const CORNER_LABELS: Record<CornerKey, string> = {
  tl: 'Top-Left',
  tr: 'Top-Right',
  bl: 'Bottom-Left',
  br: 'Bottom-Right',
};
const CHANNELS = [
  { key: 'r', label: 'R', color: '#ff5c6c', name: 'Red' },
  { key: 'g', label: 'G', color: '#5ce46c', name: 'Green' },
  { key: 'b', label: 'B', color: '#60a0ff', name: 'Blue' },
] as const;

const sound = useSound();
const activeCorner = ref<CornerKey>('tl');
const current = computed(() => props.corners[activeCorner.value]);
const previewCorners = computed(
  () =>
    [
      rgbToHex(props.corners.tl),
      rgbToHex(props.corners.tr),
      rgbToHex(props.corners.bl),
      rgbToHex(props.corners.br),
    ] as const,
);

function pickCorner(key: CornerKey) {
  sound.play('cursor');
  activeCorner.value = key;
}

function updateChannel(channel: keyof RgbColor, val: number) {
  emit('change', { ...props.corners, [activeCorner.value]: { ...current.value, [channel]: val } });
}
</script>

<template>
  <Dialog :open="open" @update:open="emit('update:open', $event)">
    <DialogContent style="width: min(500px, 92vw)">
      <DialogTitle>Window Color</DialogTitle>
      <DialogDescription class="mako-muted">
        Select a corner of the window, then adjust its R / G / B values.
      </DialogDescription>

      <div class="docs-color-editor">
        <div class="docs-color-preview-wrap">
          <Window class="docs-color-preview" :corners="previewCorners">
            <button
              v-for="key in ['tl', 'tr', 'bl', 'br'] as const"
              :key="key"
              type="button"
              :class="`docs-corner-btn docs-corner-btn--${key}`"
              :data-active="activeCorner === key ? 'true' : undefined"
              :aria-pressed="activeCorner === key"
              :aria-label="`Edit ${CORNER_LABELS[key]} corner`"
              @click="pickCorner(key)"
            >
              <span class="docs-corner-dot" :style="{ background: rgbToHex(corners[key]) }" />
            </button>
            <span class="docs-color-preview-label">{{ CORNER_LABELS[activeCorner] }}</span>
          </Window>
        </div>

        <div class="docs-rgb-sliders">
          <div v-for="ch in CHANNELS" :key="ch.key" class="docs-rgb-row">
            <span class="docs-rgb-label" :style="{ color: ch.color }">{{ ch.label }}</span>
            <Slider
              :aria-label="`${CORNER_LABELS[activeCorner]} ${ch.name}`"
              :min="0"
              :max="255"
              :model-value="current[ch.key]"
              @update:model-value="updateChannel(ch.key, $event)"
            />
            <span class="mako-num docs-rgb-val">{{ current[ch.key] }}</span>
          </div>
        </div>

        <div class="docs-color-actions">
          <Button @click="emit('reset')">Reset</Button>
          <Button :sound="false" @click="emit('copyCss', cornersToCss(corners))">Copy CSS</Button>
          <DialogClose>Done</DialogClose>
        </div>
      </div>
    </DialogContent>
  </Dialog>
</template>
