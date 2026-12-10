<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId, watch, type CSSProperties } from 'vue';
import { playSound } from '../composables/sound';
import { cx, useControllable } from '../composables/utils';
import { provideCommand } from './command-context';

export interface CommandListProps {
  /** Controlled selected command (use with `v-model`). */
  modelValue?: string | null;
  /** Uncontrolled initial selected command. */
  defaultValue?: string | null;
  /** Arrow-key direction. */
  orientation?: 'vertical' | 'horizontal';
  /** Render items in a multi-column grid (e.g. 2 for Items, 3 for Magic). */
  columns?: number;
  /** Wrap around from last item to first (classic JRPG feel). */
  loop?: boolean;
  /** 'manual' selects on Enter/Space/click; 'automatic' selects as the cursor moves. */
  activation?: 'manual' | 'automatic';
}

const props = withDefaults(defineProps<CommandListProps>(), {
  modelValue: undefined,
  defaultValue: null,
  orientation: 'vertical',
  loop: true,
  activation: 'manual',
});
const emit = defineEmits<{
  'update:modelValue': [value: string | null];
  /** Fires when the cursor moves to a command. */
  highlight: [value: string | null];
}>();

const root = ref<HTMLElement>();
const baseId = useId();
const selected = useControllable<string | null>(
  () => props.modelValue,
  props.defaultValue,
  (v) => emit('update:modelValue', v),
);
const highlighted = ref<string | null>(null);

const isGrid = computed(() => (props.columns ?? 1) > 1);

function options(): HTMLElement[] {
  return root.value ? Array.from(root.value.querySelectorAll<HTMLElement>('[role="option"]')) : [];
}
function enabledOptions(): HTMLElement[] {
  return options().filter((el) => el.getAttribute('aria-disabled') !== 'true');
}

// The roving tab stop: the highlighted item, else the selected one, else the first
// enabled item. It must always be an enabled item that's in the list, or keyboard users
// can't Tab into it.
const tabStop = ref<string | null>(null);
function refreshTabStop() {
  const enabled = enabledOptions().map((el) => el.dataset.value);
  const preferred = [highlighted.value, selected.value].find((v) => v != null && enabled.includes(v));
  tabStop.value = preferred ?? enabled[0] ?? null;
}
watch([highlighted, selected], refreshTabStop, { flush: 'post' });

// Items can be added, removed or disabled without this component re-rendering
// (async data, a v-for that fills in later), so watch the DOM.
let observer: MutationObserver | undefined;
onMounted(() => {
  refreshTabStop();
  if (typeof MutationObserver === 'undefined' || !root.value) return;
  observer = new MutationObserver(refreshTabStop);
  observer.observe(root.value, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['aria-disabled', 'data-value'],
  });
});
onBeforeUnmount(() => observer?.disconnect());

/**
 * Move the cursor to an item. `focus` also moves keyboard focus to it; `select: false`
 * skips automatic activation's selection (a click selects through `select()` itself).
 */
function highlight(
  value: string,
  { focus = false, select: autoSelect = true }: { focus?: boolean; select?: boolean } = {},
) {
  if (highlighted.value !== value) {
    highlighted.value = value;
    playSound('cursor');
    emit('highlight', value);
    if (autoSelect && props.activation === 'automatic') selected.value = value;
  }
  if (focus) {
    const el = options().find((o) => o.dataset.value === value);
    el?.focus();
  }
}

function select(value: string) {
  playSound('confirm');
  selected.value = value;
}

function move(delta: number) {
  const items = enabledOptions();
  if (!items.length) return;
  const all = options();
  const current = highlighted.value ?? selected.value;
  const curIdx = all.findIndex((o) => o.dataset.value === current);
  let idx = curIdx;
  // Step through all options (including disabled for correct grid geometry), skipping disabled ones.
  for (let guard = 0; guard < all.length; guard++) {
    let next = idx + delta;
    if (idx === -1) next = delta > 0 ? 0 : all.length - 1;
    if (next < 0 || next >= all.length) {
      if (!props.loop) return;
      next = ((next % all.length) + all.length) % all.length;
    }
    idx = next;
    if (all[idx].getAttribute('aria-disabled') !== 'true') break;
  }
  const value = all[idx]?.dataset.value;
  if (value != null) highlight(value, { focus: true });
}

function edge(first: boolean) {
  const items = enabledOptions();
  const el = first ? items[0] : items[items.length - 1];
  if (el?.dataset.value != null) highlight(el.dataset.value, { focus: true });
}

function onKeydown(e: KeyboardEvent) {
  const cols = props.columns ?? 1;
  const horizontal = props.orientation === 'horizontal';
  let handled = true;
  switch (e.key) {
    case 'ArrowDown':
      if (isGrid.value) move(cols);
      else if (!horizontal) move(1);
      else handled = false;
      break;
    case 'ArrowUp':
      if (isGrid.value) move(-cols);
      else if (!horizontal) move(-1);
      else handled = false;
      break;
    case 'ArrowRight':
      if (isGrid.value || horizontal) move(1);
      else handled = false;
      break;
    case 'ArrowLeft':
      if (isGrid.value || horizontal) move(-1);
      else handled = false;
      break;
    case 'Home':
      edge(true);
      break;
    case 'End':
      edge(false);
      break;
    case 'Enter':
    case ' ': {
      const value = highlighted.value;
      const el = options().find((o) => o.dataset.value === value);
      if (value != null && el?.getAttribute('aria-disabled') !== 'true') select(value);
      break;
    }
    default:
      handled = false;
  }
  if (handled) e.preventDefault();
}

function onFocusOut(e: FocusEvent) {
  if (!root.value?.contains(e.relatedTarget as Node | null)) highlighted.value = null;
}

const gridStyle = computed<CSSProperties | undefined>(() =>
  isGrid.value ? ({ '--mako-cols': props.columns } as CSSProperties) : undefined,
);

provideCommand({
  selected,
  highlighted,
  tabStop,
  idFor: (value) => `${baseId}-opt-${value}`,
  highlight,
  select,
});
</script>

<template>
  <div
    ref="root"
    role="listbox"
    :aria-orientation="isGrid ? undefined : orientation"
    :class="cx('mako-list', orientation === 'horizontal' && 'mako-list--horizontal', isGrid && 'mako-list--grid')"
    :style="gridStyle"
    @keydown="onKeydown"
    @focusout="onFocusOut"
  >
    <slot />
  </div>
</template>
