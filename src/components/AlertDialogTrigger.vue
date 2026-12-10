<script setup lang="ts">
import { AlertDialogTrigger } from 'reka-ui';

defineProps<{
  /** Render the child element as the trigger instead of a wrapping button, merging its props and behavior onto it. */
  asChild?: boolean;
}>();
</script>

<template>
  <AlertDialogTrigger :as-child="asChild" :class="asChild ? undefined : 'mako-button'"><slot /></AlertDialogTrigger>
</template>
