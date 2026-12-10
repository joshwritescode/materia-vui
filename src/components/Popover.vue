<script setup lang="ts">
import { PopoverRoot } from 'reka-ui';
import { playSound } from '../composables/sound';

export interface PopoverProps {
  /** Controlled open state (use with `v-model:open`). */
  open?: boolean;
  /** Uncontrolled initial open state. */
  defaultOpen?: boolean;
}

const props = withDefaults(defineProps<PopoverProps>(), { open: undefined, defaultOpen: false });
const emit = defineEmits<{ 'update:open': [open: boolean] }>();

function onOpen(next: boolean) {
  playSound(next ? 'modalOpen' : 'cancel');
  emit('update:open', next);
}
</script>

<template>
  <PopoverRoot :open="props.open" :default-open="defaultOpen" @update:open="onOpen">
    <slot />
  </PopoverRoot>
</template>
