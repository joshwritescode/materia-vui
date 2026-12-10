<script setup lang="ts">
import { computed, ref } from 'vue';
import { playSound } from '../composables/sound';
import { useControllable } from '../composables/utils';
import { provideOTP } from './otp-context';

export interface InputOTPProps {
  /** Number of characters (and slots) in the code. */
  maxLength?: number;
  /** Controlled value (use with `v-model`). */
  modelValue?: string;
  /** Uncontrolled initial value. */
  defaultValue?: string;
  /** Allowed characters: digits (default), alphanumeric, or a per-character RegExp. */
  pattern?: 'digits' | 'alphanumeric' | RegExp;
  /** Disable the input. */
  disabled?: boolean;
  /** Accessible name for the code input. */
  ariaLabel?: string;
  /** Form field name, so the value is submitted with a native form. */
  name?: string;
}

const props = withDefaults(defineProps<InputOTPProps>(), { maxLength: 6, pattern: 'digits' });
const emit = defineEmits<{
  'update:modelValue': [value: string];
  /** Fires once every slot is filled. */
  complete: [value: string];
}>();

const value = useControllable(
  () => props.modelValue,
  props.defaultValue ?? '',
  (v) => emit('update:modelValue', v),
);
const focused = ref(false);
const input = ref<HTMLInputElement>();

const charTest = computed<RegExp>(() => {
  if (props.pattern instanceof RegExp) return props.pattern;
  return props.pattern === 'alphanumeric' ? /^[a-zA-Z0-9]$/ : /^[0-9]$/;
});

function sanitize(raw: string): string {
  const test = charTest.value;
  return Array.from(raw)
    .filter((c) => {
      test.lastIndex = 0;
      return test.test(c);
    })
    .join('')
    .slice(0, props.maxLength);
}

function onInput(event: Event) {
  const el = event.target as HTMLInputElement;
  const next = sanitize(el.value);
  el.value = next;
  if (next === value.value) return;
  const complete = next.length === props.maxLength;
  playSound(complete ? 'save' : 'cursor');
  value.value = next;
  if (complete) emit('complete', next);
}

function keepCaretAtEnd() {
  const el = input.value;
  if (el) el.setSelectionRange(el.value.length, el.value.length);
}

provideOTP({
  chars: computed(() => Array.from(value.value)),
  activeIndex: computed(() => (focused.value ? Math.min(value.value.length, props.maxLength - 1) : null)),
});
</script>

<template>
  <div class="mako-otp" :data-disabled="disabled ? '' : undefined" style="position: relative">
    <slot />
    <input
      ref="input"
      :value="value"
      :maxlength="maxLength"
      :disabled="disabled"
      :aria-label="ariaLabel"
      :name="name"
      :inputmode="pattern === 'digits' ? 'numeric' : 'text'"
      autocomplete="one-time-code"
      spellcheck="false"
      class="mako-otp-input"
      @input="onInput"
      @focus="
        focused = true;
        keepCaretAtEnd();
      "
      @blur="focused = false"
      @keyup="keepCaretAtEnd"
      @click="keepCaretAtEnd"
    />
  </div>
</template>
