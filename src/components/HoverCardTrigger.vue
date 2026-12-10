<script setup lang="ts">
import { HoverCardTrigger } from 'reka-ui';

defineProps<{
  /** Render the child element as the trigger instead of a wrapping button, merging its props and behavior onto it. */
  asChild?: boolean;
}>();
</script>

<template>
  <HoverCardTrigger :as-child="asChild" class="mako-hover-trigger"><slot /></HoverCardTrigger>
</template>
