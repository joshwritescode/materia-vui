<script setup lang="ts">
import { CollapsibleTrigger, injectCollapsibleRootContext } from 'reka-ui';
import { dataAttr } from '../composables/utils';
import { DisclosureCaret } from './icons';

const ctx = injectCollapsibleRootContext();
</script>

<template>
  <CollapsibleTrigger :data-open="dataAttr(ctx.open.value)" class="mako-collapsible-trigger">
    <span><slot /></span>
    <DisclosureCaret />
  </CollapsibleTrigger>
</template>
