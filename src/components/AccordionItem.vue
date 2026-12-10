<script setup lang="ts">
import { AccordionItem } from 'reka-ui';

defineProps<{
  /** Unique value identifying this item, used by `v-model`. */
  value: string;
  /** Disable this item so it can’t be opened or closed. */
  disabled?: boolean;
}>();
</script>

<template>
  <AccordionItem :value="value" :disabled="disabled" class="mako-accordion-item"><slot /></AccordionItem>
</template>
