<script setup lang="ts">
import { ToggleGroupRoot } from 'reka-ui';
import { computed } from 'vue';
import { playSound } from '../composables/sound';
import { useControllable } from '../composables/utils';
import { provideToggleGroup } from './toggle-context';

export interface ToggleGroupProps {
  /** Controlled pressed values (use with `v-model`). */
  modelValue?: string[];
  /** Uncontrolled initial pressed values. */
  defaultValue?: string[];
  /** Allow several toggles to be on at once. Otherwise turning one on turns the others off. */
  multiple?: boolean;
  /** Disable every toggle in the group. */
  disabled?: boolean;
}

const props = withDefaults(defineProps<ToggleGroupProps>(), { multiple: false });
const emit = defineEmits<{ 'update:modelValue': [value: string[]] }>();

const value = useControllable(
  () => props.modelValue,
  props.defaultValue ?? [],
  (v) => emit('update:modelValue', v),
);

// Reka's single mode takes a scalar; '' stands for "nothing pressed" so Reka stays controlled.
const rekaValue = computed(() => (props.multiple ? value.value : (value.value[0] ?? '')));

function onChange(next: unknown) {
  const arr = Array.isArray(next) ? (next as string[]) : next == null || next === '' ? [] : [String(next)];
  playSound(arr.length > 0 ? 'toggleOn' : 'toggleOff');
  value.value = arr;
}

provideToggleGroup({ isPressed: (v) => value.value.includes(v) });
</script>

<template>
  <ToggleGroupRoot
    :type="multiple ? 'multiple' : 'single'"
    :model-value="rekaValue"
    :disabled="disabled"
    class="mako-toggle-group"
    @update:model-value="onChange"
  >
    <slot />
  </ToggleGroupRoot>
</template>
