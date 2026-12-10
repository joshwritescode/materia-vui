<script setup lang="ts">
import { MenubarContent, MenubarPortal } from 'reka-ui';

export interface MenubarContentProps {
  /** Alignment against the trigger along the chosen side. */
  align?: 'start' | 'center' | 'end';
  /** Distance in pixels between the trigger and the content. */
  sideOffset?: number;
}

defineOptions({ inheritAttrs: false });
withDefaults(defineProps<MenubarContentProps>(), { align: 'start', sideOffset: 6 });
</script>

<template>
  <MenubarPortal>
    <MenubarContent v-bind="$attrs" :align="align" :side-offset="sideOffset" class="mako-window mako-menu-content">
      <slot />
    </MenubarContent>
  </MenubarPortal>
</template>
