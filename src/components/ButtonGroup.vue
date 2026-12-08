<script setup lang="ts">
export interface ButtonGroupProps {
  orientation?: 'horizontal' | 'vertical';
}

withDefaults(defineProps<ButtonGroupProps>(), { orientation: 'horizontal' });
</script>

<template>
  <div role="group" :data-orientation="orientation" class="mako-button-group">
    <slot />
  </div>
</template>
