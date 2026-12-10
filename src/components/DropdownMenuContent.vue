<script setup lang="ts">
import { DropdownMenuContent, DropdownMenuPortal } from 'reka-ui';

export interface DropdownMenuContentProps {
  /** Preferred side of the trigger to place the content on. Flips when there isn't room. */
  side?: 'top' | 'right' | 'bottom' | 'left';
  /** Alignment against the trigger along the chosen side. */
  align?: 'start' | 'center' | 'end';
  /** Distance in pixels between the trigger and the content. */
  sideOffset?: number;
}

defineOptions({ inheritAttrs: false });
withDefaults(defineProps<DropdownMenuContentProps>(), { side: 'bottom', align: 'start', sideOffset: 6 });
</script>

<template>
  <DropdownMenuPortal>
    <DropdownMenuContent
      v-bind="$attrs"
      :side="side"
      :align="align"
      :side-offset="sideOffset"
      class="mako-window mako-menu-content"
    >
      <slot />
    </DropdownMenuContent>
  </DropdownMenuPortal>
</template>
