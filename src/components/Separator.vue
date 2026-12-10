<script setup lang="ts">
import { Separator as RekaSeparator } from 'reka-ui';

export interface SeparatorProps {
  /** Draw a horizontal or vertical rule. */
  orientation?: 'horizontal' | 'vertical';
  /** Purely visual separators are hidden from assistive technology. */
  decorative?: boolean;
}

withDefaults(defineProps<SeparatorProps>(), { orientation: 'horizontal', decorative: false });
</script>

<template>
  <RekaSeparator :orientation="orientation" :decorative="decorative" class="mako-separator" />
</template>
