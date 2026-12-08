<script setup lang="ts">
import { CollapsibleRoot } from 'reka-ui';
import { playSound } from '../composables/sound';

export interface CollapsibleProps {
  /** Controlled open state (use with `v-model:open`). */
  open?: boolean;
  defaultOpen?: boolean;
  disabled?: boolean;
}

const props = withDefaults(defineProps<CollapsibleProps>(), { open: undefined, defaultOpen: false });
const emit = defineEmits<{ 'update:open': [open: boolean] }>();

function onOpen(next: boolean) {
  playSound(next ? 'confirm' : 'cancel');
  emit('update:open', next);
}
</script>

<template>
  <CollapsibleRoot
    :open="props.open"
    :default-open="defaultOpen"
    :disabled="disabled"
    class="mako-window mako-collapsible"
    @update:open="onOpen"
  >
    <slot />
  </CollapsibleRoot>
</template>
