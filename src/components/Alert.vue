<script setup lang="ts">
import { computed } from 'vue';
import { cx } from '../composables/utils';
import Window, { type WindowProps } from './Window.vue';

export type AlertVariant = 'default' | 'warning' | 'destructive';
export interface AlertProps extends WindowProps {
  /** Color scheme: `warning` is yellow, `destructive` is red. */
  variant?: AlertVariant;
}

const props = withDefaults(defineProps<AlertProps>(), { variant: 'default' });
const windowProps = computed<WindowProps>(() => ({
  corners: props.corners,
  compact: props.compact,
  flush: props.flush,
  badge: props.badge,
}));
</script>

<template>
  <Window
    v-bind="windowProps"
    role="alert"
    :class="cx('mako-alert', variant !== 'default' && `mako-alert--${variant}`)"
  >
    <slot />
  </Window>
</template>
