<script setup lang="ts">
import { TooltipTrigger } from 'reka-ui';

defineProps<{
  /** Render the child element as the trigger instead of a wrapping button, merging its props and behavior onto it. */
  asChild?: boolean;
}>();
</script>

<template>
  <TooltipTrigger :as-child="asChild"><slot /></TooltipTrigger>
</template>
