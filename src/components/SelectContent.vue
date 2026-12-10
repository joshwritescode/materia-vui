<script setup lang="ts">
import { SelectContent, SelectPortal, SelectViewport } from 'reka-ui';

export interface SelectContentProps {
  /** Distance in pixels between the trigger and the list. */
  sideOffset?: number;
}

defineOptions({ inheritAttrs: false });
withDefaults(defineProps<SelectContentProps>(), { sideOffset: 4 });
</script>

<template>
  <SelectPortal>
    <SelectContent
      v-bind="$attrs"
      position="popper"
      :side-offset="sideOffset"
      class="mako-window mako-select-content"
      :style="{ '--anchor-width': 'var(--reka-select-trigger-width)' }"
    >
      <SelectViewport><slot /></SelectViewport>
    </SelectContent>
  </SelectPortal>
</template>
