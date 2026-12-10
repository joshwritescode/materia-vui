<script setup lang="ts">
import { TabsRoot } from 'reka-ui';
import { playSound } from '../composables/sound';

export interface TabsProps {
  /** Controlled active tab (use with `v-model`). */
  modelValue?: string;
  /** Uncontrolled initial active tab. */
  defaultValue?: string;
  /** Arrow-key direction for moving between tabs. */
  orientation?: 'horizontal' | 'vertical';
}

const props = withDefaults(defineProps<TabsProps>(), { orientation: 'horizontal' });
const emit = defineEmits<{ 'update:modelValue': [value: string] }>();

function onChange(next: string | number) {
  if (next != null) {
    playSound('cursor');
    emit('update:modelValue', String(next));
  }
}
</script>

<template>
  <TabsRoot
    :model-value="props.modelValue"
    :default-value="props.defaultValue"
    :orientation="orientation"
    class="mako-tabs"
    @update:model-value="onChange"
  >
    <slot />
  </TabsRoot>
</template>
