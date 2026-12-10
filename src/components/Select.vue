<script setup lang="ts">
import { SelectRoot } from 'reka-ui';
import { playSound } from '../composables/sound';

export interface SelectProps {
  /** Controlled value (use with `v-model`). */
  modelValue?: string;
  /** Uncontrolled initial value. */
  defaultValue?: string;
  /** Disable the select. */
  disabled?: boolean;
  /** Form field name, so the value is submitted with a native form. */
  name?: string;
}

const props = defineProps<SelectProps>();
const emit = defineEmits<{ 'update:modelValue': [value: string] }>();

function onChange(next: unknown) {
  if (next != null && !Array.isArray(next)) {
    playSound('confirm');
    emit('update:modelValue', String(next));
  }
}

function onOpen(next: boolean) {
  if (!next) playSound('cancel');
}
</script>

<template>
  <SelectRoot
    :model-value="props.modelValue"
    :default-value="props.defaultValue"
    :disabled="disabled"
    :name="name"
    @update:model-value="onChange"
    @update:open="onOpen"
  >
    <slot />
  </SelectRoot>
</template>
