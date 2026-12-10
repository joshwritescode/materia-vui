<script setup lang="ts">
export interface StatRow {
  label: string;
  value: string | number;
  delta?: number;
}

defineProps<{
  /** Stats to show: `label` and `value`, plus an optional `delta` shown in yellow (+) or red (-). */
  rows: readonly StatRow[];
}>();
</script>

<template>
  <dl style="margin: 0; display: grid; gap: 4px">
    <div v-for="row in rows" :key="row.label" class="mako-stat-row">
      <dt class="mako-label--regular">{{ row.label }}</dt>
      <dd style="margin: 0; display: inline-flex; gap: 8px" class="mako-num">
        <span>{{ row.value }}</span>
        <span v-if="row.delta !== undefined && row.delta !== 0" :class="row.delta > 0 ? 'mako-yellow' : 'mako-red'">
          {{ row.delta > 0 ? `+${row.delta}` : row.delta }}
        </span>
      </dd>
    </div>
  </dl>
</template>
