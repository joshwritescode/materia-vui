<script setup lang="ts">
import { RadioGroupRoot } from 'reka-ui';
import { playSound } from '../composables/sound';

export interface RadioGroupProps {
  /** Controlled value (use with `v-model`). */
  modelValue?: string;
  /** Uncontrolled initial value. */
  defaultValue?: string;
  /** Arrow-key direction and layout of the options. */
  orientation?: 'vertical' | 'horizontal';
  /** Disable every option. */
  disabled?: boolean;
  /** Form field name, so the value is submitted with a native form. */
  name?: string;
}

const props = withDefaults(defineProps<RadioGroupProps>(), { orientation: 'vertical' });
const emit = defineEmits<{ 'update:modelValue': [value: string] }>();

function onChange(next: unknown) {
  if (next != null) {
    playSound('confirm');
    emit('update:modelValue', String(next));
  }
}
</script>

<template>
  <RadioGroupRoot
    :model-value="props.modelValue"
    :default-value="props.defaultValue"
    :orientation="orientation"
    :data-orientation="orientation"
    :disabled="disabled"
    :name="name"
    class="mako-radio-group"
    @update:model-value="onChange"
  >
    <slot />
  </RadioGroupRoot>
</template>
