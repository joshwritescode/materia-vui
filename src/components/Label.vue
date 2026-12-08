<script setup lang="ts">
import { Label as RekaLabel } from 'reka-ui';

export interface LabelProps {
  /** id of the labelled control. */
  for?: string;
}

defineProps<LabelProps>();
</script>

<template>
  <RekaLabel :for="$props.for" class="mako-field-label"><slot /></RekaLabel>
</template>
