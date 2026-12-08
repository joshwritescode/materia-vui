<script setup lang="ts">
import { ComboboxItem, injectComboboxRootContext } from 'reka-ui';
import { computed } from 'vue';
import { dataAttr } from '../composables/utils';

export interface ComboboxItemProps {
  value: string;
  disabled?: boolean;
}

const props = defineProps<ComboboxItemProps>();
const ctx = injectComboboxRootContext();
const selected = computed(() => ctx.modelValue.value === props.value);
</script>

<template>
  <ComboboxItem :value="value" :disabled="disabled" :data-selected="dataAttr(selected)" class="mako-combobox-item">
    <slot />
  </ComboboxItem>
</template>
