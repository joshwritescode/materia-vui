<script setup lang="ts">
import { AccordionHeader, AccordionTrigger, injectAccordionItemContext } from 'reka-ui';
import { dataAttr } from '../composables/utils';
import { DisclosureCaret } from './icons';

const item = injectAccordionItemContext();
</script>

<template>
  <AccordionHeader class="mako-accordion-header">
    <AccordionTrigger :data-open="dataAttr(item.open.value)" class="mako-accordion-trigger">
      <span><slot /></span>
      <DisclosureCaret />
    </AccordionTrigger>
  </AccordionHeader>
</template>
