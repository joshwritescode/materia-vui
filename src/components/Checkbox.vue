<script setup lang="ts">
import { CheckboxIndicator, CheckboxRoot } from 'reka-ui';
import { playSound } from '../composables/sound';

export interface CheckboxProps {
  /** Controlled checked state (use with `v-model`). */
  modelValue?: boolean;
  /** Uncontrolled initial checked state. */
  defaultValue?: boolean;
  /** Disable the checkbox. */
  disabled?: boolean;
  /** Accessible name when no label slot is given. */
  ariaLabel?: string;
  /** Form field name, so the value is submitted with a native form. */
  name?: string;
  /** Value submitted with the form when checked. */
  value?: string;
}

defineOptions({ inheritAttrs: false });
const props = withDefaults(defineProps<CheckboxProps>(), {
  modelValue: undefined,
  defaultValue: undefined,
});
const emit = defineEmits<{ 'update:modelValue': [checked: boolean] }>();

function onChange(next: boolean | 'indeterminate') {
  const checked = next === true;
  playSound(checked ? 'confirm' : 'cancel');
  emit('update:modelValue', checked);
}
</script>

<template>
  <label v-if="$slots.default" class="mako-checkbox-label" v-bind="$attrs">
    <CheckboxRoot
      :model-value="props.modelValue"
      :default-value="props.modelValue === undefined ? props.defaultValue : undefined"
      :disabled="disabled"
      :name="name"
      :value="value"
      class="mako-checkbox"
      @update:model-value="onChange"
    >
      <CheckboxIndicator class="mako-checkbox-indicator" />
    </CheckboxRoot>
    <span><slot /></span>
  </label>
  <CheckboxRoot
    v-else
    v-bind="$attrs"
    :model-value="props.modelValue"
    :default-value="props.modelValue === undefined ? props.defaultValue : undefined"
    :disabled="disabled"
    :name="name"
    :value="value"
    :aria-label="ariaLabel"
    class="mako-checkbox"
    @update:model-value="onChange"
  >
    <CheckboxIndicator class="mako-checkbox-indicator" />
  </CheckboxRoot>
</template>
