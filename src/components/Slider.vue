<script setup lang="ts">
import { SliderRange, SliderRoot, SliderThumb, SliderTrack } from 'reka-ui';
import { computed } from 'vue';
import { playSound } from '../composables/sound';
import { useControllable } from '../composables/utils';

export interface SliderProps {
  /** Controlled value (use with `v-model`). */
  modelValue?: number;
  /** Uncontrolled initial value (default: 50). */
  defaultValue?: number;
  /** Smallest value. */
  min?: number;
  /** Largest value. */
  max?: number;
  /** Amount each arrow key press changes the value by. */
  step?: number;
  /** Disable the slider. */
  disabled?: boolean;
  /** Accessible name for the slider thumb. */
  ariaLabel?: string;
  /** Left endpoint label (e.g. 'Fast'). Also available as the `min` slot. */
  minLabel?: string;
  /** Right endpoint label (e.g. 'Slow'). Also available as the `max` slot. */
  maxLabel?: string;
}

const props = withDefaults(defineProps<SliderProps>(), {
  defaultValue: 50,
  min: 0,
  max: 100,
  step: 1,
});
const emit = defineEmits<{ 'update:modelValue': [value: number] }>();

const value = useControllable(
  () => props.modelValue,
  props.defaultValue,
  (v) => emit('update:modelValue', v),
);
const rekaValue = computed(() => [value.value]);

function onChange(next: number[] | undefined) {
  const num = next?.[0];
  if (typeof num === 'number' && num !== value.value) {
    playSound('cursor');
    value.value = num;
  }
}
</script>

<template>
  <div class="mako-slider">
    <span v-if="minLabel || $slots.min"><slot name="min">{{ minLabel }}</slot></span>
    <SliderRoot
      :model-value="rekaValue"
      :min="min"
      :max="max"
      :step="step"
      :disabled="disabled"
      class="mako-slider-control"
      @update:model-value="onChange"
    >
      <SliderTrack class="mako-slider-track">
        <SliderRange class="mako-slider-indicator" />
      </SliderTrack>
      <SliderThumb :aria-label="ariaLabel" class="mako-slider-thumb" />
    </SliderRoot>
    <span v-if="maxLabel || $slots.max"><slot name="max">{{ maxLabel }}</slot></span>
  </div>
</template>
