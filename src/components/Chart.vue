<script setup lang="ts">
import { computed } from 'vue';
import type { GaugeVariant } from './Gauge.vue';

export interface ChartDatum {
  label: string;
  value: number;
  max?: number;
  variant?: GaugeVariant;
  valueText?: string;
}

export interface ChartProps {
  /** Heading shown above the chart. Also available as the `title` slot. */
  title?: string;
  /** Bars to draw: `label` and `value`, plus optional `max`, `variant` (gauge color) and `valueText`. */
  data: readonly ChartDatum[];
  /** Shared maximum scale across bars (defaults to the highest value in data). */
  max?: number;
  /** Height of the plot area in pixels (default: 180). */
  height?: number;
}

const props = withDefaults(defineProps<ChartProps>(), { height: 180 });

const computedMax = computed(() => props.max ?? Math.max(1, ...props.data.map((d) => d.max ?? d.value)));
const bars = computed(() =>
  props.data.map((item) => {
    const barMax = item.max ?? computedMax.value;
    const pct = Math.max(0, Math.min(100, (item.value / barMax) * 100));
    return {
      item,
      barMax,
      variant: item.variant ?? 'hp',
      full: pct >= 100,
      height: `${Math.round((pct / 100) * (props.height - 34))}px`,
    };
  }),
);
</script>

<template>
  <div role="img" :aria-label="title ?? 'Bar chart'" class="mako-window mako-chart">
    <h3 v-if="title || $slots.title" class="mako-chart-title"><slot name="title">{{ title }}</slot></h3>
    <div class="mako-chart-frame">
      <div class="mako-chart-yaxis" aria-hidden="true">
        <span>{{ computedMax }}</span>
        <span>{{ Math.round(computedMax / 2) }}</span>
        <span>0</span>
      </div>
      <div class="mako-chart-plot">
        <div class="mako-chart-area" :style="{ height: `${height}px` }">
          <div v-for="bar in bars" :key="bar.item.label" class="mako-chart-col">
            <span class="mako-chart-value">{{ bar.item.valueText ?? bar.item.value }}</span>
            <div
              role="meter"
              :aria-label="bar.item.label"
              :aria-valuenow="bar.item.value"
              :aria-valuemin="0"
              :aria-valuemax="bar.barMax"
              :class="`mako-chart-bar mako-chart-fill--${bar.variant}`"
              :data-full="bar.full ? 'true' : undefined"
              :style="{ height: bar.height }"
            />
          </div>
        </div>
        <div class="mako-chart-xaxis">
          <span v-for="item in data" :key="item.label" class="mako-chart-label">{{ item.label }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
