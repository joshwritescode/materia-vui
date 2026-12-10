<script setup lang="ts">
import { DropdownMenuRoot } from 'reka-ui';
import { provideMenuAction } from '../composables/menu-action';
import { playSound } from '../composables/sound';

export interface DropdownMenuProps {
  /** Controlled open state (use with `v-model:open`). */
  open?: boolean;
  /** Uncontrolled initial open state. */
  defaultOpen?: boolean;
}

const props = withDefaults(defineProps<DropdownMenuProps>(), { open: undefined, defaultOpen: false });
const emit = defineEmits<{
  'update:open': [open: boolean];
  /** Fires with the `value` of the chosen item. */
  action: [value: string];
}>();

function onOpen(next: boolean) {
  playSound(next ? 'cursor' : 'cancel');
  emit('update:open', next);
}

provideMenuAction((value) => {
  playSound('confirm');
  emit('action', value);
});
</script>

<template>
  <DropdownMenuRoot :open="props.open" :default-open="defaultOpen" @update:open="onOpen">
    <slot />
  </DropdownMenuRoot>
</template>
