<script setup lang="ts">
import { ComboboxRoot } from 'reka-ui';
import { useId } from 'vue';
import { playSound } from '../composables/sound';
import { provideComboboxInputId } from './combobox-context';

export interface ComboboxProps {
  /** Controlled value (use with `v-model`). */
  modelValue?: string;
  /** Uncontrolled initial value. */
  defaultValue?: string;
  /** Disable the combobox. */
  disabled?: boolean;
}

const props = defineProps<ComboboxProps>();
const emit = defineEmits<{ 'update:modelValue': [value: string] }>();
provideComboboxInputId(`mako-combobox-${useId()}`);

function onChange(next: unknown) {
  if (next != null && !Array.isArray(next)) {
    playSound('confirm');
    emit('update:modelValue', String(next));
  }
}
</script>

<template>
  <div class="mako-combobox">
    <ComboboxRoot
      :model-value="props.modelValue"
      :default-value="props.defaultValue"
      :disabled="disabled"
      open-on-click
      @update:model-value="onChange"
    >
      <slot />
    </ComboboxRoot>
  </div>
</template>
