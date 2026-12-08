<script setup lang="ts">
import { injectMenubarMenuContext, injectMenubarRootContext, MenubarTrigger } from 'reka-ui';
import { computed } from 'vue';
import { dataAttr } from '../composables/utils';

const root = injectMenubarRootContext();
const menu = injectMenubarMenuContext();
const open = computed(() => root.modelValue.value === menu.value);
</script>

<template>
  <MenubarTrigger :data-open="dataAttr(open)" class="mako-menubar-trigger"><slot /></MenubarTrigger>
</template>
