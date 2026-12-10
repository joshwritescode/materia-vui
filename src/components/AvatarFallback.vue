<script setup lang="ts">
import { AvatarFallback as RekaAvatarFallback } from 'reka-ui';

defineProps<{
  /** Wait this many milliseconds before showing the fallback, so it doesn’t flash while the image loads. */
  delayMs?: number;
}>();
</script>

<template>
  <RekaAvatarFallback :delay-ms="delayMs" class="mako-avatar-fallback"><slot /></RekaAvatarFallback>
</template>
