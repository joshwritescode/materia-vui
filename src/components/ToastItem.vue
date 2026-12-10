<script setup lang="ts">
import { onBeforeUnmount, onMounted, watch } from 'vue';
import { playSound } from '../composables/sound';
import type { Toast, ToastContent } from '../composables/toaster';

const props = defineProps<{ toast: Toast<unknown> }>();
const emit = defineEmits<{ dismiss: [] }>();

let timer: ReturnType<typeof setTimeout> | undefined;
let remaining = props.toast.duration;
let startedAt = 0;
// The countdown only runs while the toast has neither the pointer nor focus.
let hovered = false;
let focused = false;

function start() {
  if (timer !== undefined || hovered || focused || !Number.isFinite(remaining)) return;
  startedAt = Date.now();
  timer = setTimeout(() => {
    timer = undefined;
    emit('dismiss');
  }, remaining);
}
function pause() {
  if (timer === undefined) return;
  clearTimeout(timer);
  timer = undefined;
  remaining -= Date.now() - startedAt;
}

// toaster.update() and toaster.promise() replace the toast in place, so this component
// is reused: restart the countdown when the duration changes (e.g. loading -> success).
watch(
  () => props.toast.duration,
  (duration) => {
    clearTimeout(timer);
    timer = undefined;
    remaining = duration;
    start();
  },
);

function onPointerEnter() {
  hovered = true;
  pause();
}
function onPointerLeave() {
  hovered = false;
  start();
}
function onFocusIn() {
  focused = true;
  pause();
}
function onFocusOut(event: FocusEvent) {
  // Moving focus between the toast's own elements doesn't count as leaving it.
  const next = event.relatedTarget;
  if (next instanceof Node && (event.currentTarget as Element).contains(next)) return;
  focused = false;
  start();
}

onMounted(() => {
  playSound('toast');
  start();
});
onBeforeUnmount(() => clearTimeout(timer));

function onAction(event: MouseEvent) {
  props.toast.action?.onAction?.(event);
  if (props.toast.action?.dismiss !== false) emit('dismiss');
}

// Render string / VNode / render-function content.
const Content = (p: { value: ToastContent | unknown }) =>
  (typeof p.value === 'function' ? (p.value as () => unknown)() : p.value) as never;
Content.props = ['value'];
</script>

<template>
  <div
    :role="toast.priority === 'assertive' ? 'alert' : 'status'"
    :aria-live="toast.priority"
    aria-atomic="true"
    :data-type="toast.type"
    class="mako-window mako-toast"
    @pointerenter="onPointerEnter"
    @pointerleave="onPointerLeave"
    @focusin="onFocusIn"
    @focusout="onFocusOut"
  >
    <div style="display: grid; gap: 2px">
      <div v-if="toast.title != null" class="mako-toast-title"><Content :value="toast.title" /></div>
      <div v-if="toast.description != null" class="mako-toast-desc"><Content :value="toast.description" /></div>
    </div>
    <button v-if="toast.action" type="button" class="mako-button mako-button--ghost" @click="onAction">
      <Content :value="toast.action.label" />
    </button>
  </div>
</template>
