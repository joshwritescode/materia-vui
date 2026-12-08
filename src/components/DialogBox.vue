<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import Window, { type WindowProps } from './Window.vue';

export interface DialogBoxProps extends WindowProps {
  /** Speaker name displayed at the top of the box. */
  speaker?: string;
  /** Speech text. */
  text: string;
  /** Reveal characters one by one like an RPG field message. */
  typewriter?: boolean;
  /** Milliseconds per character when typewriter is enabled. */
  speedMs?: number;
}

const props = withDefaults(defineProps<DialogBoxProps>(), { typewriter: false, speedMs: 24 });
const windowProps = computed<WindowProps>(() => ({
  corners: props.corners,
  compact: props.compact,
  flush: props.flush,
  badge: props.badge,
}));

const visibleCount = ref(props.typewriter ? 0 : props.text.length);
let timer: number | undefined;

function stop() {
  if (timer !== undefined) {
    window.clearInterval(timer);
    timer = undefined;
  }
}

watch(
  () => [props.text, props.typewriter, props.speedMs] as const,
  ([text, typewriter, speedMs]) => {
    stop();
    if (!typewriter || typeof window === 'undefined') {
      visibleCount.value = text.length;
      return;
    }
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      visibleCount.value = text.length;
      return;
    }
    visibleCount.value = 0;
    timer = window.setInterval(() => {
      if (visibleCount.value >= text.length) {
        visibleCount.value = text.length;
        stop();
      } else {
        visibleCount.value++;
      }
    }, speedMs);
  },
  { immediate: true },
);
onBeforeUnmount(stop);

const shown = computed(() =>
  visibleCount.value < props.text.length ? props.text.slice(0, visibleCount.value) : props.text,
);

function revealAll() {
  if (visibleCount.value < props.text.length) visibleCount.value = props.text.length;
}
</script>

<template>
  <Window v-bind="windowProps" @click="revealAll">
    <div v-if="speaker" class="mako-dialog-title">{{ speaker }}</div>
    <p class="mako-dialog-body">{{ shown }}</p>
    <slot />
  </Window>
</template>
