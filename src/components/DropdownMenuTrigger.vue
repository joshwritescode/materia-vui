<script setup lang="ts">
import { DropdownMenuTrigger } from 'reka-ui';

defineProps<{
  /** Render the child element as the trigger instead of a wrapping button, merging its props and behavior onto it. */
  asChild?: boolean;
}>();
</script>

<template>
  <DropdownMenuTrigger :as-child="asChild" :class="asChild ? undefined : 'mako-button'"><slot /></DropdownMenuTrigger>
</template>
