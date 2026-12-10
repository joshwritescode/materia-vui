<script setup lang="ts">
import { computed, useId } from 'vue';

export type ProgressVariant = 'exp' | 'limit' | 'atb' | 'hp' | 'mp';

export interface ProgressProps {
  /** Current value. */
  value: number;
  /** Value at which the bar is full. */
  max?: number;
  /** Bar type, which sets its color: EXP, Limit, ATB, HP or MP. */
  variant?: ProgressVariant;
  /** Visible label. Also available as the `label` slot. */
  label?: string;
  /** Accessible name when there’s no visible label. */
  ariaLabel?: string;
}

const props = withDefaults(defineProps<ProgressProps>(), { max: 100, variant: 'exp' });
const slots = defineSlots<{
  /** Visible label. Overrides the `label` prop. */
  label?: () => unknown;
}>();
const labelId = useId();

const hasLabel = computed(() => Boolean(props.label || slots.label));
const isThin = computed(() => props.variant === 'hp' || props.variant === 'mp');
const pct = computed(() => (props.max > 0 ? Math.max(0, Math.min(100, (props.value / props.max) * 100)) : 0));
</script>

<template>
  <div
    role="progressbar"
    :aria-valuenow="value"
    :aria-valuemin="0"
    :aria-valuemax="max"
    :aria-label="hasLabel ? undefined : (ariaLabel ?? 'Progress')"
    :aria-labelledby="hasLabel ? labelId : undefined"
    class="mako-gauge"
  >
    <span v-if="hasLabel" :id="labelId"><slot name="label">{{ label }}</slot></span>
    <div :class="isThin ? 'mako-gauge-track--thin' : 'mako-gauge-track--boxed'">
      <div
        :data-full="value >= max ? 'true' : undefined"
        :class="`mako-gauge-fill--${variant}`"
        :style="{ width: `${pct}%` }"
      />
    </div>
  </div>
</template>
