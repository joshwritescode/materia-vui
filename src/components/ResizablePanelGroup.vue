<script setup lang="ts">
import { Comment, Fragment, computed, ref, Text, type VNode } from 'vue';
import { playSound } from '../composables/sound';
import { useControllable } from '../composables/utils';

export interface ResizablePanelGroupProps {
  /** Place the panels side by side (`horizontal`) or stacked (`vertical`). */
  direction?: 'horizontal' | 'vertical';
  /** Controlled percentage of the first panel (use with `v-model:split`). */
  split?: number;
  /** Uncontrolled initial percentage of the first panel (default: 45). */
  defaultSplit?: number;
  /** Smallest percentage the first panel can shrink to. */
  minSplit?: number;
  /** Largest percentage the first panel can grow to. */
  maxSplit?: number;
  /** Omit the Window bevel on the first pane (useful when nesting). */
  bareFirst?: boolean;
  /** Omit the Window bevel on the second pane (useful when nesting). */
  bareSecond?: boolean;
}

const props = withDefaults(defineProps<ResizablePanelGroupProps>(), {
  direction: 'horizontal',
  split: undefined,
  defaultSplit: 45,
  minSplit: 20,
  maxSplit: 80,
  bareFirst: false,
  bareSecond: false,
});
const emit = defineEmits<{ 'update:split': [split: number] }>();
const slots = defineSlots<{
  /** Either pass exactly two children, or use the `first` / `second` slots. */
  default?: () => VNode[];
  /** Content of the first panel. */
  first?: () => unknown;
  /** Content of the second panel. */
  second?: () => unknown;
}>();

const split = useControllable(
  () => props.split,
  props.defaultSplit,
  (v) => emit('update:split', v),
);
const container = ref<HTMLElement>();

const clamp = (v: number) => Math.max(props.minSplit, Math.min(props.maxSplit, v));
function setSplit(v: number) {
  const next = clamp(v);
  if (next !== split.value) {
    split.value = next;
  }
}

function flatten(nodes: VNode[]): VNode[] {
  return nodes.flatMap((n) => {
    if (n.type === Comment) return [];
    if (n.type === Text && typeof n.children === 'string' && !n.children.trim()) return [];
    if (n.type === Fragment && Array.isArray(n.children)) return flatten(n.children as VNode[]);
    return [n];
  });
}

const defaultChildren = computed(() => (slots.default ? flatten(slots.default()) : []));

function startDrag(e: PointerEvent) {
  e.preventDefault();
  const el = container.value;
  const handle = e.currentTarget as HTMLElement;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  // Capture the pointer so moves outside the handle still reach it. Listening on the
  // handle (not window) means nothing is left behind if the component unmounts mid-drag.
  handle.setPointerCapture?.(e.pointerId);
  const onMove = (ev: PointerEvent) => {
    const ratio =
      props.direction === 'horizontal'
        ? ((ev.clientX - rect.left) / rect.width) * 100
        : ((ev.clientY - rect.top) / rect.height) * 100;
    setSplit(Math.round(ratio));
  };
  // A touch gesture the browser takes over ends in pointercancel, not pointerup.
  const ends = ['pointerup', 'pointercancel', 'lostpointercapture'] as const;
  const onEnd = () => {
    handle.removeEventListener('pointermove', onMove);
    ends.forEach((type) => handle.removeEventListener(type, onEnd));
  };
  handle.addEventListener('pointermove', onMove);
  ends.forEach((type) => handle.addEventListener(type, onEnd));
}

function onKeydown(e: KeyboardEvent) {
  const dec = props.direction === 'horizontal' ? 'ArrowLeft' : 'ArrowUp';
  const inc = props.direction === 'horizontal' ? 'ArrowRight' : 'ArrowDown';
  if (e.key === dec || e.key === inc) {
    e.preventDefault();
    playSound('cursor');
    setSplit(split.value + (e.key === inc ? 5 : -5));
  }
}
</script>

<template>
  <div ref="container" :data-direction="direction" class="mako-resizable">
    <div
      :class="bareFirst ? 'mako-resizable-panel--bare' : 'mako-window mako-resizable-panel'"
      :style="{ flex: `0 0 calc(${split}% - 5px)` }"
    >
      <slot name="first"><component :is="defaultChildren[0]" v-if="defaultChildren[0]" /></slot>
    </div>
    <div
      role="separator"
      tabindex="0"
      :aria-orientation="direction === 'horizontal' ? 'vertical' : 'horizontal'"
      :aria-valuenow="split"
      :aria-valuemin="minSplit"
      :aria-valuemax="maxSplit"
      aria-label="Resize panels"
      class="mako-resizable-handle"
      @pointerdown="startDrag"
      @keydown="onKeydown"
    />
    <div :class="bareSecond ? 'mako-resizable-panel--bare' : 'mako-window mako-resizable-panel'" style="flex: 1">
      <slot name="second"><component :is="defaultChildren[1]" v-if="defaultChildren[1]" /></slot>
    </div>
  </div>
</template>
