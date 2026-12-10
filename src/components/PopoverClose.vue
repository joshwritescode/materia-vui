<script setup lang="ts">
import { PopoverClose } from 'reka-ui';

defineProps<{
  /** Render the child element as the close control instead of a wrapping button, merging its props and behavior onto it. */
  asChild?: boolean;
}>();
</script>

<template>
  <PopoverClose :as-child="asChild" :class="asChild ? undefined : 'mako-button mako-button--ghost'">
    <slot />
  </PopoverClose>
</template>
