<script setup lang="ts">
import { ref } from 'vue';
import { DatePicker } from '@joshbrowndev/materia-vui';

const date = ref<Date | null>(new Date(1997, 0, 31));
</script>

<template>
  <div style="display: grid; gap: 12px; place-items: center">
    <DatePicker v-model="date" />
    <span class="mako-muted">Mission Date: {{ date ? date.toDateString() : 'Unset' }}</span>
  </div>
</template>
