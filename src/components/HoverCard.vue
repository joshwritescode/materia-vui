<script setup lang="ts">
import { HoverCardRoot } from 'reka-ui';

export interface HoverCardProps {
  /** Controlled open state (use with `v-model:open`). */
  open?: boolean;
  /** Uncontrolled initial open state. */
  defaultOpen?: boolean;
  /** Milliseconds the pointer must rest on the trigger before the card opens. */
  openDelay?: number;
  /** Milliseconds before the card closes after the pointer leaves. */
  closeDelay?: number;
}

const props = withDefaults(defineProps<HoverCardProps>(), {
  open: undefined,
  defaultOpen: false,
  openDelay: 500,
  closeDelay: 300,
});
const emit = defineEmits<{ 'update:open': [open: boolean] }>();
</script>

<template>
  <HoverCardRoot
    :open="props.open"
    :default-open="defaultOpen"
    :open-delay="openDelay"
    :close-delay="closeDelay"
    @update:open="emit('update:open', $event)"
  >
    <slot />
  </HoverCardRoot>
</template>
