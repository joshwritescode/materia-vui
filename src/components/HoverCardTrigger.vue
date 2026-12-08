<script setup lang="ts">
import { HoverCardTrigger } from 'reka-ui';

defineProps<{ asChild?: boolean }>();
</script>

<template>
  <HoverCardTrigger :as-child="asChild" class="mako-hover-trigger"><slot /></HoverCardTrigger>
</template>
