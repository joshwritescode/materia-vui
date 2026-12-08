<script setup lang="ts">
import { MenubarRoot } from 'reka-ui';

export interface MenubarProps {
  ariaLabel?: string;
  loop?: boolean;
}

withDefaults(defineProps<MenubarProps>(), { ariaLabel: 'Menu bar', loop: true });
</script>

<template>
  <MenubarRoot :aria-label="ariaLabel" :loop="loop" class="mako-window mako-menubar"><slot /></MenubarRoot>
</template>
