<script setup lang="ts">
import { computed } from 'vue';

export interface SkeletonProps {
  width?: number | string;
  height?: number | string;
}

const props = withDefaults(defineProps<SkeletonProps>(), { height: 20 });
const toCss = (v: number | string | undefined) => (typeof v === 'number' ? `${v}px` : v);
const style = computed(() => ({ width: toCss(props.width), height: toCss(props.height) }));
</script>

<template>
  <span aria-hidden="true" class="mako-skeleton" :style="style" />
</template>
