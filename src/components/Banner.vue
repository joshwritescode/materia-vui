<script setup lang="ts">
import Window, { type WindowProps } from './Window.vue';

export interface BannerProps extends WindowProps {}

const props = defineProps<BannerProps>();
</script>

<template>
  <Window v-bind="props" role="status" aria-live="polite" class="mako-banner">
    <slot />
  </Window>
</template>
