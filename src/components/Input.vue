<script setup lang="ts">
import { useControllable } from '../composables/utils'

export interface InputProps {
  /** Controlled value (use with `v-model`). */
  modelValue?: string
  /** Uncontrolled initial value. */
  defaultValue?: string
}

const props = defineProps<InputProps>()
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

const value = useControllable(
  () => props.modelValue,
  props.defaultValue ?? '',
  (v) => emit('update:modelValue', v),
)
</script>

<template>
  <input
    class="mako-input"
    :value="value"
    @input="value = ($event.target as HTMLInputElement).value"
  />
</template>
