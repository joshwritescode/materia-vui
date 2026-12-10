<script setup lang="ts">
import { DialogRoot } from 'reka-ui';
import { toRef } from 'vue';
import { playSound } from '../composables/sound';
import { provideDrawerSide, type DrawerSide } from './drawer-context';

export interface DrawerProps {
  /** Controlled open state (use with `v-model:open`). */
  open?: boolean;
  /** Uncontrolled initial open state. */
  defaultOpen?: boolean;
  /** Screen edge the drawer slides in from. */
  side?: DrawerSide;
}

const props = withDefaults(defineProps<DrawerProps>(), {
  open: undefined,
  defaultOpen: false,
  side: 'right',
});
const emit = defineEmits<{ 'update:open': [open: boolean] }>();
provideDrawerSide(toRef(props, 'side'));

function onOpen(next: boolean) {
  playSound(next ? 'modalOpen' : 'cancel');
  emit('update:open', next);
}
</script>

<template>
  <DialogRoot :open="props.open" :default-open="defaultOpen" @update:open="onOpen">
    <slot />
  </DialogRoot>
</template>
