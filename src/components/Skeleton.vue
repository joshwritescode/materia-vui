<script setup lang="ts">
import { computed } from 'vue';

export interface SkeletonProps {
  /** Width. Numbers are pixels; strings are any CSS length, e.g. `"60%"`. */
  width?: number | string;
  /** Height. Numbers are pixels; strings are any CSS length. */
  height?: number | string;
}

const props = withDefaults(defineProps<SkeletonProps>(), { height: 20 });
const toCss = (v: number | string | undefined) => (typeof v === 'number' ? `${v}px` : v);
const style = computed(() => ({ width: toCss(props.width), height: toCss(props.height) }));
</script>

<template>
  <span aria-hidden="true" class="mako-skeleton" :style="style" />
</template>
