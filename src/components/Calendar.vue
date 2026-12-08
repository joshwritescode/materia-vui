<script setup lang="ts">
import { computed, ref } from 'vue';
import { playSound } from '../composables/sound';
import { dataAttr, useControllable } from '../composables/utils';
import { ArrowLeft, ArrowRight } from './icons';

export interface CalendarProps {
  /** Controlled selected date (use with `v-model`). */
  modelValue?: Date | null;
  /** Uncontrolled initial selected date. */
  defaultValue?: Date | null;
  /** Initial visible month (defaults to the selected date or today). */
  defaultMonth?: Date;
  /** Predicate to disable specific dates. */
  disabledDate?: (date: Date) => boolean;
}

const props = withDefaults(defineProps<CalendarProps>(), {
  modelValue: undefined,
  defaultValue: null,
});
const emit = defineEmits<{
  'update:modelValue': [date: Date];
  /** Fires when a day is chosen. */
  select: [date: Date];
}>();

const WEEKDAYS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'] as const;
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

function isSameDay(a: Date | null | undefined, b: Date): boolean {
  return !!a && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

const today = new Date();
const selected = useControllable<Date | null>(
  () => props.modelValue,
  props.defaultValue,
  (v) => {
    if (v) emit('update:modelValue', v);
  },
);

const anchor = props.defaultMonth ?? selected.value ?? today;
const viewYear = ref(anchor.getFullYear());
const viewMonth = ref(anchor.getMonth());

const days = computed(() => {
  const startOffset = new Date(viewYear.value, viewMonth.value, 1).getDay();
  return Array.from({ length: 42 }, (_, i) => {
    const date = new Date(viewYear.value, viewMonth.value, 1 - startOffset + i);
    return { date, outside: date.getMonth() !== viewMonth.value };
  });
});

function stepMonth(delta: number) {
  playSound('cursor');
  const next = new Date(viewYear.value, viewMonth.value + delta, 1);
  viewYear.value = next.getFullYear();
  viewMonth.value = next.getMonth();
}

function pickDate(date: Date) {
  if (props.disabledDate?.(date)) {
    playSound('error');
    return;
  }
  playSound('confirm');
  selected.value = date;
  if (date.getMonth() !== viewMonth.value || date.getFullYear() !== viewYear.value) {
    viewYear.value = date.getFullYear();
    viewMonth.value = date.getMonth();
  }
  emit('select', date);
}
</script>

<template>
  <div role="application" :aria-label="`${MONTHS[viewMonth]} ${viewYear}`" class="mako-window mako-calendar">
    <div class="mako-calendar-header">
      <button type="button" class="mako-calendar-nav" aria-label="Previous month" @click="stepMonth(-1)">
        <ArrowLeft />
      </button>
      <div class="mako-calendar-month">{{ MONTHS[viewMonth] }} {{ viewYear }}</div>
      <button type="button" class="mako-calendar-nav" aria-label="Next month" @click="stepMonth(1)">
        <ArrowRight />
      </button>
    </div>

    <div class="mako-calendar-weekdays" role="row">
      <div v-for="day in WEEKDAYS" :key="day" role="columnheader" class="mako-calendar-weekday">{{ day }}</div>
    </div>

    <div class="mako-calendar-grid" role="grid">
      <button
        v-for="{ date, outside } in days"
        :key="date.toISOString()"
        type="button"
        class="mako-calendar-day"
        :disabled="Boolean(disabledDate?.(date))"
        :aria-pressed="isSameDay(selected, date)"
        :aria-label="date.toDateString()"
        :data-outside="dataAttr(outside)"
        :data-today="dataAttr(isSameDay(today, date))"
        :data-selected="dataAttr(isSameDay(selected, date))"
        @click="pickDate(date)"
      >
        {{ date.getDate() }}
      </button>
    </div>
  </div>
</template>
