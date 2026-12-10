<script setup lang="ts">
import { DialogTrigger } from 'reka-ui';

defineProps<{
  /** Render the child element as the trigger instead of a wrapping button, merging its props and behavior onto it. */
  asChild?: boolean;
}>();
</script>

<template>
  <DialogTrigger :as-child="asChild" :class="asChild ? undefined : 'mako-button'"><slot /></DialogTrigger>
</template>
