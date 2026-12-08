<script setup lang="ts">
import { useControllable } from '../composables/utils';

export interface TextareaProps {
  /** Controlled value (use with `v-model`). */
  modelValue?: string;
  /** Uncontrolled initial value. */
  defaultValue?: string;
}

const props = defineProps<TextareaProps>();
const emit = defineEmits<{ 'update:modelValue': [value: string] }>();

const value = useControllable(
  () => props.modelValue,
  props.defaultValue ?? '',
  (v) => emit('update:modelValue', v),
);

// The ruled lines are a background, which doesn't scroll with a textarea's text
// (and Chrome ignores `background-attachment: local` on textareas). Expose the scroll
// offset so vue-adapter.css can shift the lines to match.
function syncScroll(event: Event) {
  const el = event.currentTarget as HTMLTextAreaElement;
  el.style.setProperty('--mako-textarea-scroll', `${el.scrollTop}px`);
}
</script>

<template>
  <textarea
    class="mako-textarea"
    :value="value"
    @input="value = ($event.target as HTMLTextAreaElement).value"
    @scroll="syncScroll"
  />
</template>
