<script setup lang="ts">
import { AvatarImage as RekaAvatarImage } from 'reka-ui';

defineProps<{
  /** Image URL. */
  src: string;
  /** Alternative text for the image. */
  alt?: string;
}>();
</script>

<template>
  <RekaAvatarImage :src="src" :alt="alt" class="mako-avatar-image" />
</template>
