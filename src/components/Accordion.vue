<script setup lang="ts">
import { AccordionRoot } from 'reka-ui';
import { computed } from 'vue';
import { playSound } from '../composables/sound';
import { useControllable } from '../composables/utils';

export interface AccordionProps {
  /** Controlled open item values (use with `v-model`). */
  modelValue?: string[];
  /** Uncontrolled initially open item values. */
  defaultValue?: string[];
  /** Allow several items open at once. */
  multiple?: boolean;
  /** Disable every item. */
  disabled?: boolean;
}

const props = defineProps<AccordionProps>();
const emit = defineEmits<{ 'update:modelValue': [value: string[]] }>();

const value = useControllable(
  () => props.modelValue,
  props.defaultValue ?? [],
  (v) => emit('update:modelValue', v),
);

// Reka's single mode takes a scalar; '' stands for "all closed" so Reka stays controlled.
const rekaValue = computed(() => (props.multiple ? value.value : (value.value[0] ?? '')));

function onChange(next: unknown) {
  const arr = Array.isArray(next) ? (next as string[]) : next == null || next === '' ? [] : [String(next)];
  playSound(arr.length > 0 ? 'confirm' : 'cancel');
  value.value = arr;
}
</script>

<template>
  <AccordionRoot
    :type="multiple ? 'multiple' : 'single'"
    collapsible
    :model-value="rekaValue"
    :disabled="disabled"
    class="mako-window mako-accordion"
    @update:model-value="onChange"
  >
    <slot />
  </AccordionRoot>
</template>
