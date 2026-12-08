<script setup lang="ts">
import { ref } from 'vue';
import { Button, ButtonGroup, Chart, type ChartDatum } from '@joshbrowndev/materia-vui';

const PARTY_CHART_DATA: ChartDatum[] = [
  { label: 'HP', value: 84, max: 100, variant: 'hp', valueText: '2345' },
  { label: 'MP', value: 68, max: 100, variant: 'mp', valueText: '559' },
  { label: 'EXP', value: 76, max: 100, variant: 'exp', valueText: '76%' },
  { label: 'LIMIT', value: 100, max: 100, variant: 'limit', valueText: 'MAX' },
  { label: 'TIME', value: 92, max: 100, variant: 'atb', valueText: '92%' },
];
const MATERIA_CHART_DATA: ChartDatum[] = [
  { label: 'Fire', value: 100, max: 100, variant: 'limit', valueText: 'MSTR' },
  { label: 'Ice', value: 64, max: 100, variant: 'hp', valueText: 'LV 2' },
  { label: 'Restore', value: 88, max: 100, variant: 'mp', valueText: 'LV 3' },
  { label: 'All', value: 45, max: 100, variant: 'exp', valueText: 'LV 2' },
  { label: 'Bolt', value: 78, max: 100, variant: 'atb', valueText: 'LV 3' },
];

const mode = ref<'party' | 'materia'>('party');
</script>

<template>
  <div style="display: grid; gap: 14px; width: 100%; max-width: 480px">
    <ButtonGroup>
      <Button @click="mode = 'party'">Battle Stats</Button>
      <Button @click="mode = 'materia'">Materia Growth</Button>
    </ButtonGroup>
    <Chart
      :title="mode === 'party' ? 'Cloud · Battle Gauges' : 'Equipped Materia AP'"
      :data="mode === 'party' ? PARTY_CHART_DATA : MATERIA_CHART_DATA"
    />
  </div>
</template>
