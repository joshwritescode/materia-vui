<script setup lang="ts">
import { computed } from 'vue';
import { dataAttr } from '../composables/utils';
import { injectCommand } from './command-context';

export interface CommandItemProps {
  /** Unique value identifying this command, used by `v-model`. */
  value: string;
  /** Disable this item: it can’t be chosen and keyboard navigation skips it. */
  disabled?: boolean;
  /** Optional right-aligned quantity or cost (e.g. ': 52'). Also available as the `quantity` slot. */
  quantity?: string | number;
}

const props = defineProps<CommandItemProps>();
defineSlots<{
  default?: () => unknown;
  /** Content before the label, e.g. an item or materia icon. */
  icon?: () => unknown;
  /** Right-aligned quantity or cost. Overrides the `quantity` prop. */
  quantity?: () => unknown;
}>();
const ctx = injectCommand();

const isSelected = computed(() => ctx.selected.value === props.value);
const isHighlighted = computed(() => ctx.highlighted.value === props.value);

// A mouse press focuses the item before the click. That focus only moves the cursor:
// the click does the selecting, so it's reported once even with automatic activation.
let pressed = false;
function onPointerDown() {
  pressed = true;
}
function onClick() {
  pressed = false;
  if (props.disabled) return;
  ctx.highlight(props.value, { select: false });
  ctx.select(props.value);
}
function onFocus() {
  if (!props.disabled) ctx.highlight(props.value, { select: !pressed });
  pressed = false;
}
</script>

<template>
  <div
    :id="ctx.idFor(value)"
    role="option"
    :data-value="value"
    :tabindex="ctx.tabStop.value === value ? 0 : -1"
    :aria-selected="isSelected"
    :aria-disabled="disabled ? 'true' : undefined"
    :data-disabled="dataAttr(disabled)"
    :data-selected="dataAttr(isSelected)"
    :data-highlighted="dataAttr(isHighlighted)"
    class="mako-list-item"
    @pointerdown="onPointerDown"
    @click="onClick"
    @focus="onFocus"
  >
    <slot name="icon" />
    <span><slot /></span>
    <span v-if="quantity !== undefined || $slots.quantity" class="mako-list-item-qty">
      <slot name="quantity">{{ quantity }}</slot>
    </span>
  </div>
</template>
