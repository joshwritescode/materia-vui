<script setup lang="ts">
import { ComboboxAnchor, ComboboxInput } from 'reka-ui';
import { injectComboboxInputId } from './combobox-context';

defineOptions({ inheritAttrs: false });
defineProps<{
  /** Text shown in the input when it’s empty. */
  placeholder?: string;
}>();
const inputId = injectComboboxInputId();
</script>

<template>
  <ComboboxAnchor as-child>
    <ComboboxInput
      :id="inputId"
      v-bind="$attrs"
      :placeholder="placeholder"
      :display-value="(v: unknown) => (v == null ? '' : String(v))"
      class="mako-input"
    />
  </ComboboxAnchor>
</template>
