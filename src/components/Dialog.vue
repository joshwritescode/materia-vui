<script setup lang="ts">
import { DialogRoot } from 'reka-ui';
import { playSound } from '../composables/sound';

export interface DialogProps {
  /** Controlled open state (use with `v-model:open`). */
  open?: boolean;
  /** Uncontrolled initial open state. */
  defaultOpen?: boolean;
  /** Trap focus inside the dialog and make the rest of the page inert while it’s open. */
  modal?: boolean;
}

const props = withDefaults(defineProps<DialogProps>(), {
  open: undefined,
  defaultOpen: false,
  modal: true,
});
const emit = defineEmits<{ 'update:open': [open: boolean] }>();

function onOpen(next: boolean) {
  playSound(next ? 'modalOpen' : 'cancel');
  emit('update:open', next);
}
</script>

<template>
  <DialogRoot :open="props.open" :default-open="defaultOpen" :modal="modal" @update:open="onOpen">
    <slot />
  </DialogRoot>
</template>
