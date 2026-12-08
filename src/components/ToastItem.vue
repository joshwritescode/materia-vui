<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue';
import { playSound } from '../composables/sound';
import type { Toast, ToastContent } from '../composables/toaster';

const props = defineProps<{ toast: Toast<unknown> }>();
const emit = defineEmits<{ dismiss: [] }>();

let timer: ReturnType<typeof setTimeout> | undefined;
let remaining = Number.isFinite(props.toast.duration) ? props.toast.duration : Infinity;
let startedAt = 0;

function start() {
  if (!Number.isFinite(remaining)) return;
  startedAt = Date.now();
  timer = setTimeout(() => emit('dismiss'), remaining);
}
function pause() {
  if (timer === undefined) return;
  clearTimeout(timer);
  timer = undefined;
  remaining -= Date.now() - startedAt;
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
    @pointerenter="pause"
    @pointerleave="start"
    @focusin="pause"
    @focusout="start"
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
