<script setup lang="ts">
import { ComboboxContent, ComboboxEmpty, ComboboxPortal, ComboboxViewport } from 'reka-ui';

export interface ComboboxContentProps {
  /** Distance in pixels between the input and the list. */
  sideOffset?: number;
  /** Text shown when the filter matches nothing. Also available as the `empty` slot. */
  emptyText?: string;
}

defineOptions({ inheritAttrs: false });
withDefaults(defineProps<ComboboxContentProps>(), { sideOffset: 6, emptyText: 'No matches.' });
</script>

<template>
  <ComboboxPortal>
    <ComboboxContent
      v-bind="$attrs"
      position="popper"
      :side-offset="sideOffset"
      class="mako-window mako-combobox-content"
      :style="{ '--anchor-width': 'var(--reka-combobox-trigger-width)' }"
    >
      <ComboboxViewport class="mako-combobox-list">
        <ComboboxEmpty class="mako-muted"><slot name="empty">{{ emptyText }}</slot></ComboboxEmpty>
        <slot />
      </ComboboxViewport>
    </ComboboxContent>
  </ComboboxPortal>
</template>
