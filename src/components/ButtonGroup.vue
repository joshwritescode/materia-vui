<script setup lang="ts">
export interface ButtonGroupProps {
  /** Lay the buttons out in a row or a column. */
  orientation?: 'horizontal' | 'vertical';
}

withDefaults(defineProps<ButtonGroupProps>(), { orientation: 'horizontal' });
</script>

<template>
  <div role="group" :data-orientation="orientation" class="mako-button-group">
    <slot />
  </div>
</template>
