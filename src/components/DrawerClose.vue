<script setup lang="ts">
import { DialogClose } from 'reka-ui';

defineProps<{
  /** Render the child element as the close control instead of a wrapping button, merging its props and behavior onto it. */
  asChild?: boolean;
}>();
</script>

<template>
  <DialogClose :as-child="asChild" :class="asChild ? undefined : 'mako-button mako-button--ghost'">
    <slot />
  </DialogClose>
</template>
