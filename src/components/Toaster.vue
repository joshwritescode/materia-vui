<script setup lang="ts">
import { MakoTransitionGroup } from '../composables/presence';
import type { ToasterInstance } from '../composables/toaster';
import ToastItem from './ToastItem.vue';

export interface ToasterProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  toaster: ToasterInstance<any>;
  ariaLabel?: string;
}

withDefaults(defineProps<ToasterProps>(), { ariaLabel: 'Notifications' });
</script>

<template>
  <Teleport to="body">
    <MakoTransitionGroup tag="section" :aria-label="ariaLabel" class="mako-toast-region">
      <ToastItem v-for="t in toaster.toasts" :key="t.id" :toast="t" @dismiss="toaster.dismiss(t.id)" />
    </MakoTransitionGroup>
  </Teleport>
</template>
