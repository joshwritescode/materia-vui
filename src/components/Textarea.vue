<script setup lang="ts">
import { useControllable } from '../composables/utils'

export interface TextareaProps {
  /** Controlled value (use with `v-model`). */
  modelValue?: string
  /** Uncontrolled initial value. */
  defaultValue?: string
}

const props = defineProps<TextareaProps>()
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

const value = useControllable(
  () => props.modelValue,
  props.defaultValue ?? '',
  (v) => emit('update:modelValue', v),
)
</script>

<template>
  <textarea
    class="mako-textarea"
    :value="value"
    @input="value = ($event.target as HTMLTextAreaElement).value"
  />
</template>
