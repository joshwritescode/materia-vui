<script setup lang="ts">
import { injectSelectRootContext, SelectItem, SelectItemText } from 'reka-ui';
import { computed } from 'vue';
import { dataAttr } from '../composables/utils';

export interface SelectItemProps {
  value: string;
  disabled?: boolean;
}

const props = defineProps<SelectItemProps>();
const ctx = injectSelectRootContext();
const selected = computed(() => ctx.modelValue.value === props.value);
</script>

<template>
  <SelectItem :value="value" :disabled="disabled" :data-selected="dataAttr(selected)" class="mako-select-item">
    <SelectItemText><slot /></SelectItemText>
  </SelectItem>
</template>
