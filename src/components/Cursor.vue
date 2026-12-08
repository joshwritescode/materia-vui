<script setup lang="ts">
import { cx } from '../composables/utils';

export interface CursorProps {
  /** Subtle stepped horizontal bob. */
  animated?: boolean;
}

withDefaults(defineProps<CursorProps>(), { animated: true });
</script>

<template>
  <span aria-hidden="true" :class="cx('mako-cursor', animated && 'mako-cursor--animated')" />
</template>
