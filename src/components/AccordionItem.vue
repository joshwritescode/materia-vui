<script setup lang="ts">
import { AccordionItem } from 'reka-ui';

defineProps<{ value: string; disabled?: boolean }>();
</script>

<template>
  <AccordionItem :value="value" :disabled="disabled" class="mako-accordion-item"><slot /></AccordionItem>
</template>
