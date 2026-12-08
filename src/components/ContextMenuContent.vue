<script setup lang="ts">
import { ContextMenuContent, ContextMenuPortal } from 'reka-ui';

defineOptions({ inheritAttrs: false });
</script>

<template>
  <ContextMenuPortal>
    <ContextMenuContent v-bind="$attrs" class="mako-window mako-menu-content"><slot /></ContextMenuContent>
  </ContextMenuPortal>
</template>
