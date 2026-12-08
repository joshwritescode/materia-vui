<script setup lang="ts">
import { RadioGroupIndicator, RadioGroupItem } from 'reka-ui';

export interface RadioGroupItemProps {
  value: string;
  disabled?: boolean;
}

defineProps<RadioGroupItemProps>();
</script>

<template>
  <label class="mako-radio-label">
    <RadioGroupItem :value="value" :disabled="disabled" class="mako-radio">
      <!-- The indicator only renders while checked; `data-checked` feeds `.mako-radio-label:has([data-checked])`. -->
      <RadioGroupIndicator class="mako-radio-indicator" data-checked="" />
    </RadioGroupItem>
    <span><slot /></span>
  </label>
</template>
