<script setup lang="ts">
import { MenubarContent, MenubarPortal } from 'reka-ui';

export interface MenubarContentProps {
  align?: 'start' | 'center' | 'end';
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
