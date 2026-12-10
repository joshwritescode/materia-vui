<script setup lang="ts">
import { SwitchRoot } from 'reka-ui';
import { playSound } from '../composables/sound';
import { dataAttr, useControllable } from '../composables/utils';

export interface SwitchProps {
  /** Controlled checked state (use with `v-model`). */
  modelValue?: boolean;
  /** Uncontrolled initial checked state. */
  defaultValue?: boolean;
  /** Disable the switch. */
  disabled?: boolean;
  /** Accessible name when there’s no associated label. */
  ariaLabel?: string;
  /** Label shown when unchecked (e.g. 'Mono'). Also available as the `off` slot. */
  offLabel?: string;
  /** Label shown when checked (e.g. 'Stereo'). Also available as the `on` slot. */
  onLabel?: string;
  /** Form field name, so the value is submitted with a native form. */
  name?: string;
}

const props = withDefaults(defineProps<SwitchProps>(), {
  modelValue: undefined,
  defaultValue: false,
  offLabel: 'Off',
  onLabel: 'On',
});
const emit = defineEmits<{ 'update:modelValue': [checked: boolean] }>();

const checked = useControllable(
  () => props.modelValue,
  props.defaultValue,
  (v) => emit('update:modelValue', v),
);

function onChange(next: boolean) {
  playSound(next ? 'toggleOn' : 'toggleOff');
  checked.value = next;
}
</script>

<template>
  <SwitchRoot
    :model-value="checked"
    :disabled="disabled"
    :aria-label="ariaLabel"
    :name="name"
    :data-checked="dataAttr(checked)"
    :data-unchecked="dataAttr(!checked)"
    class="mako-switch"
    @update:model-value="onChange"
  >
    <span class="mako-switch-option mako-switch-option--off"><slot name="off">{{ offLabel }}</slot></span>
    <span class="mako-switch-option mako-switch-option--on"><slot name="on">{{ onLabel }}</slot></span>
  </SwitchRoot>
</template>
