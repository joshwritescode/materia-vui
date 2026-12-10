<script setup lang="ts">
import { TooltipProvider, TooltipRoot } from 'reka-ui';

export interface TooltipProps {
  /** Controlled open state (use with `v-model:open`). */
  open?: boolean;
  /** Uncontrolled initial open state. */
  defaultOpen?: boolean;
  /** Hover delay before opening, in ms. */
  delayDuration?: number;
}

const props = withDefaults(defineProps<TooltipProps>(), {
  open: undefined,
  defaultOpen: false,
  delayDuration: 400,
});
const emit = defineEmits<{ 'update:open': [open: boolean] }>();
</script>

<template>
  <TooltipProvider :delay-duration="delayDuration">
    <TooltipRoot :open="props.open" :default-open="defaultOpen" @update:open="emit('update:open', $event)">
      <slot />
    </TooltipRoot>
  </TooltipProvider>
</template>
