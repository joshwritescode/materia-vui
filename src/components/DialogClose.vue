<script setup lang="ts">
import { DialogClose } from 'reka-ui';

defineProps<{ asChild?: boolean }>();
</script>

<template>
  <DialogClose :as-child="asChild" :class="asChild ? undefined : 'mako-button mako-button--ghost'">
    <slot />
  </DialogClose>
</template>
