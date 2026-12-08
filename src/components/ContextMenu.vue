<script setup lang="ts">
import { ContextMenuRoot } from 'reka-ui';
import { provideMenuAction } from '../composables/menu-action';
import { playSound } from '../composables/sound';

const emit = defineEmits<{
  'update:open': [open: boolean];
  /** Fires with the `value` of the chosen item. */
  action: [value: string];
}>();

provideMenuAction((value) => {
  playSound('confirm');
  emit('action', value);
});
</script>

<template>
  <ContextMenuRoot @update:open="emit('update:open', $event)"><slot /></ContextMenuRoot>
</template>
