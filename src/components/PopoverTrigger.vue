<script setup lang="ts">
import { PopoverTrigger } from 'reka-ui';

defineProps<{ asChild?: boolean }>();
</script>

<template>
  <PopoverTrigger :as-child="asChild" :class="asChild ? undefined : 'mako-button'"><slot /></PopoverTrigger>
</template>
