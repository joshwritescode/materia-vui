<script setup lang="ts">
import { MenubarMenu } from 'reka-ui';
import { provideMenuAction } from '../composables/menu-action';
import { playSound } from '../composables/sound';

defineProps<{
  /** Unique value identifying this menu. */
  value?: string;
}>();
const emit = defineEmits<{
  /** Fires with the `value` of the chosen item. */
  action: [value: string];
}>();

provideMenuAction((value) => {
  playSound('confirm');
  emit('action', value);
});
</script>

<template>
  <MenubarMenu :value="value"><slot /></MenubarMenu>
</template>
