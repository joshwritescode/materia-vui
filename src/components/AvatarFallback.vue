<script setup lang="ts">
import { AvatarFallback as RekaAvatarFallback } from 'reka-ui';

defineProps<{ delayMs?: number }>();
</script>

<template>
  <RekaAvatarFallback :delay-ms="delayMs" class="mako-avatar-fallback"><slot /></RekaAvatarFallback>
</template>
