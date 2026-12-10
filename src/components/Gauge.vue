<script setup lang="ts">
import { computed, useId } from 'vue';
import { cx } from '../composables/utils';

export type GaugeVariant = 'hp' | 'mp' | 'exp' | 'limit' | 'atb';

export interface GaugeProps {
  /** Gauge type, which sets its color and style: thin HP and MP bars, or EXP, Limit and ATB bars. */
  variant: GaugeVariant;
  /** Current value. */
  value: number;
  /** Value at which the gauge is full. */
  max?: number;
  /** Value at which the gauge is empty. */
  min?: number;
  /** Visible label (e.g. 'HP', 'next level'). Also available as the `label` slot. */
  label?: string;
  /** Accessible label when no visible label is given. */
  ariaLabel?: string;
  /** Show a numeric readout like `2067/2345`. Defaults to true for hp/mp. */
  showValues?: boolean;
  /** Custom value text override. */
  valueText?: string;
  /** Highlight full state (Limit shimmer or ATB ready). Auto-detected when value >= max. */
  full?: boolean;
}

const props = withDefaults(defineProps<GaugeProps>(), {
  max: 100,
  min: 0,
  showValues: undefined,
  full: undefined,
});
const slots = defineSlots<{
  /** Visible label. Overrides the `label` prop. */
  label?: () => unknown;
}>();
const labelId = useId();

const hasLabel = computed(() => Boolean(props.label || slots.label));
const isThin = computed(() => props.variant === 'hp' || props.variant === 'mp');
const showValues = computed(() => props.showValues ?? isThin.value);
const showReadout = computed(() => props.valueText !== undefined || showValues.value);
const isFull = computed(() => props.full ?? props.value >= props.max);
const isLowHp = computed(
  () => props.variant === 'hp' && props.max > 0 && props.value / props.max <= 0.25 && props.value > 0,
);
const isKo = computed(() => props.variant === 'hp' && props.value <= 0);
const valueClass = computed(() => cx('mako-num', isKo.value && 'mako-red', isLowHp.value && 'mako-yellow'));
const readout = computed(() => props.valueText ?? `${props.value}/${props.max}`);
const pct = computed(() => {
  const range = props.max - props.min;
  return range > 0 ? Math.max(0, Math.min(100, ((props.value - props.min) / range) * 100)) : 0;
});
const meterAttrs = computed(() => ({
  role: 'meter',
  'aria-valuenow': props.value,
  'aria-valuemin': props.min,
  'aria-valuemax': props.max,
  'aria-label': hasLabel.value ? undefined : (props.ariaLabel ?? props.variant.toUpperCase()),
  'aria-labelledby': hasLabel.value ? labelId : undefined,
}));
</script>

<template>
  <div v-if="isThin" v-bind="meterAttrs" class="mako-gauge mako-gauge--thin">
    <span v-if="hasLabel" :id="labelId" class="mako-label"><slot name="label">{{ label }}</slot></span>
    <div class="mako-gauge-value-col">
      <span v-if="showReadout" :class="valueClass">{{ readout }}</span>
      <div class="mako-gauge-track--thin">
        <div
          :data-full="isFull ? 'true' : undefined"
          :class="`mako-gauge-fill--${variant}`"
          :style="{ width: `${pct}%` }"
        />
      </div>
    </div>
  </div>
  <div v-else v-bind="meterAttrs" class="mako-gauge">
    <div v-if="hasLabel || showReadout" class="mako-gauge-header">
      <span v-if="hasLabel" :id="labelId"><slot name="label">{{ label }}</slot></span>
      <span v-if="showReadout" :class="valueClass">{{ readout }}</span>
    </div>
    <div class="mako-gauge-track--boxed">
      <div
        :data-full="isFull ? 'true' : undefined"
        :class="`mako-gauge-fill--${variant}`"
        :style="{ width: `${pct}%` }"
      />
    </div>
  </div>
</template>
