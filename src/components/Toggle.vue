<script setup lang="ts">
import { Toggle as RekaToggle, ToggleGroupItem } from 'reka-ui';
import { computed } from 'vue';
import { playSound } from '../composables/sound';
import { dataAttr, useControllable } from '../composables/utils';
import { injectToggleGroup } from './toggle-context';

export interface ToggleProps {
  /** Item value when used inside a ToggleGroup. */
  value?: string;
  /** Controlled pressed state for a standalone toggle (use with `v-model`). */
  modelValue?: boolean;
  /** Uncontrolled initial pressed state for a standalone toggle. */
  defaultValue?: boolean;
  /** Disable the toggle. */
  disabled?: boolean;
}

const props = withDefaults(defineProps<ToggleProps>(), {
  modelValue: undefined,
  defaultValue: false,
});
const emit = defineEmits<{ 'update:modelValue': [pressed: boolean] }>();

const group = injectToggleGroup();

const pressed = useControllable(
  () => props.modelValue,
  props.defaultValue,
  (v) => emit('update:modelValue', v),
);

const groupPressed = computed(() => (group && props.value != null ? group.isPressed(props.value) : false));

function onChange(next: boolean) {
  playSound(next ? 'toggleOn' : 'toggleOff');
  pressed.value = next;
}
</script>

<template>
  <ToggleGroupItem
    v-if="group && value != null"
    :value="value"
    :disabled="disabled"
    :data-pressed="dataAttr(groupPressed)"
    class="mako-toggle"
  >
    <slot />
  </ToggleGroupItem>
  <RekaToggle
    v-else
    :model-value="pressed"
    :disabled="disabled"
    :data-pressed="dataAttr(pressed)"
    class="mako-toggle"
    @update:model-value="onChange"
  >
    <slot />
  </RekaToggle>
</template>
