<script setup lang="ts">
import { AvatarRoot } from 'reka-ui';
import { cx } from '../composables/utils';

export type AvatarSize = 'sm' | 'md' | 'lg';
export interface AvatarProps {
  /** Portrait box size. */
  size?: AvatarSize;
}

withDefaults(defineProps<AvatarProps>(), { size: 'md' });
</script>

<template>
  <AvatarRoot :class="cx('mako-avatar', size !== 'md' && `mako-avatar--${size}`)"><slot /></AvatarRoot>
</template>
