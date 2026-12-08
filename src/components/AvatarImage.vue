<script setup lang="ts">
import { AvatarImage as RekaAvatarImage } from 'reka-ui';

defineProps<{ src: string; alt?: string }>();
</script>

<template>
  <RekaAvatarImage :src="src" :alt="alt" class="mako-avatar-image" />
</template>
