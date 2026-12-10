<script setup lang="ts">
import { AlertDialogRoot } from 'reka-ui';
import { playSound } from '../composables/sound';

export interface AlertDialogProps {
  /** Controlled open state (use with `v-model:open`). */
  open?: boolean;
  /** Uncontrolled initial open state. */
  defaultOpen?: boolean;
}

const props = withDefaults(defineProps<AlertDialogProps>(), { open: undefined, defaultOpen: false });
const emit = defineEmits<{ 'update:open': [open: boolean] }>();

function onOpen(next: boolean) {
  playSound(next ? 'modalOpen' : 'cancel');
  emit('update:open', next);
}
</script>

<template>
  <AlertDialogRoot :open="props.open" :default-open="defaultOpen" @update:open="onOpen">
    <slot />
  </AlertDialogRoot>
</template>
