<script setup lang="ts">
import { computed } from 'vue';
import Window, { type WindowProps } from './Window.vue';

export interface CounterProps extends WindowProps {
  /** Rows to show, each with a `label` and a `value`. */
  items: ReadonlyArray<{ label: string; value: string | number }>;
}

const props = defineProps<CounterProps>();
const windowProps = computed<WindowProps>(() => ({
  corners: props.corners,
  flush: props.flush,
  badge: props.badge,
}));
</script>

<template>
  <Window v-bind="windowProps" compact>
    <div style="display: grid; gap: 4px">
      <div v-for="item in items" :key="item.label" class="mako-stat-row">
        <span>{{ item.label }}</span>
        <span class="mako-num">{{ item.value }}</span>
      </div>
    </div>
  </Window>
</template>
