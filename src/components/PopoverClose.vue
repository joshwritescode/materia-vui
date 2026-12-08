<script setup lang="ts">
import { PopoverClose } from 'reka-ui';

defineProps<{ asChild?: boolean }>();
</script>

<template>
  <PopoverClose :as-child="asChild" :class="asChild ? undefined : 'mako-button mako-button--ghost'">
    <slot />
  </PopoverClose>
</template>
