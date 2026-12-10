<script setup lang="ts">
export interface SpinnerProps {
  /** Accessible name announced to screen readers. */
  label?: string;
}

withDefaults(defineProps<SpinnerProps>(), { label: 'Loading' });
</script>

<template>
  <span role="status" :aria-label="label" class="mako-spinner">
    <span class="mako-spinner-dot" aria-hidden="true" />
    <span class="mako-spinner-dot" aria-hidden="true" />
    <span class="mako-spinner-dot" aria-hidden="true" />
  </span>
</template>
