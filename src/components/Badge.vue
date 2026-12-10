<script setup lang="ts">
import { cx } from '../composables/utils';

export type BadgeVariant = 'default' | 'cyan' | 'yellow' | 'destructive';
export interface BadgeProps {
  /** Color scheme for the plaque. */
  variant?: BadgeVariant;
}

withDefaults(defineProps<BadgeProps>(), { variant: 'default' });
</script>

<template>
  <span :class="cx('mako-badge', variant !== 'default' && `mako-badge--${variant}`)"><slot /></span>
</template>
