<script setup lang="ts">
import { SelectValue } from 'reka-ui';

defineProps<{
  /** Text shown when nothing is selected. */
  placeholder?: string;
}>();
</script>

<template>
  <SelectValue :placeholder="placeholder">
    <!-- Only pass a slot through when one is given, so Reka's own label text is the fallback. -->
    <template v-if="$slots.default" #default="slotProps"><slot v-bind="slotProps" /></template>
  </SelectValue>
</template>
