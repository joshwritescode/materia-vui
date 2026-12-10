<script setup lang="ts">
import { PopoverContent, PopoverPortal, PopoverRoot, PopoverTrigger } from 'reka-ui';
import { ref } from 'vue';
import { MakoTransition } from '../composables/presence';
import { playSound } from '../composables/sound';
import { useControllable } from '../composables/utils';
import Calendar from './Calendar.vue';

export interface DatePickerProps {
  /** Controlled date (use with `v-model`). */
  modelValue?: Date | null;
  /** Uncontrolled initial date. */
  defaultValue?: Date | null;
  /** Text shown on the trigger when no date is selected. */
  placeholder?: string;
  /** Format the selected date for the trigger. Defaults to e.g. "Jun 15, 2026". */
  formatDate?: (date: Date) => string;
  /** Return `true` for dates that can’t be picked. */
  disabledDate?: (date: Date) => boolean;
}

const defaultFormat = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

const props = withDefaults(defineProps<DatePickerProps>(), {
  modelValue: undefined,
  defaultValue: null,
  placeholder: 'Pick a date',
  formatDate: undefined,
});
const emit = defineEmits<{ 'update:modelValue': [date: Date] }>();

const open = ref(false);
const selected = useControllable<Date | null>(
  () => props.modelValue,
  props.defaultValue,
  (v) => {
    if (v) emit('update:modelValue', v);
  },
);

function onOpen(next: boolean) {
  playSound(next ? 'cursor' : 'cancel');
  open.value = next;
}

function onSelect(date: Date) {
  selected.value = date;
  open.value = false;
}

const format = (d: Date) => (props.formatDate ?? defaultFormat)(d);
</script>

<template>
  <PopoverRoot :open="open" @update:open="onOpen">
    <PopoverTrigger class="mako-button">
      <span>{{ selected ? format(selected) : placeholder }}</span>
    </PopoverTrigger>
    <PopoverPortal>
      <MakoTransition>
        <PopoverContent v-if="open" force-mount :side-offset="6" class="mako-datepicker-content">
          <Calendar :model-value="selected" :disabled-date="disabledDate" @select="onSelect" />
        </PopoverContent>
      </MakoTransition>
    </PopoverPortal>
  </PopoverRoot>
</template>
