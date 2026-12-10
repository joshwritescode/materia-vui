<script setup lang="ts">
import { DropdownMenuItem } from 'reka-ui';
import { injectMenuAction } from '../composables/menu-action';

export interface MenuItemProps {
  /** Value passed to the menu’s `action` event when this item is chosen. */
  value: string;
  /** Disable this item: it can’t be chosen and keyboard navigation skips it. */
  disabled?: boolean;
}

const props = defineProps<MenuItemProps>();
const emit = defineEmits<{ select: [event: Event] }>();
const action = injectMenuAction();

function onSelect(event: Event) {
  emit('select', event);
  action(props.value);
}
</script>

<template>
  <DropdownMenuItem :disabled="disabled" :text-value="value" class="mako-menu-item" @select="onSelect">
    <slot />
  </DropdownMenuItem>
</template>
