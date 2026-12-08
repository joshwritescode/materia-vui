<script setup lang="ts">
import { ref } from 'vue';
import { Calendar } from '@joshbrowndev/materia-vui';

const date = ref<Date | null>(new Date());
</script>

<template>
  <div style="display: grid; gap: 12px; place-items: center; width: 100%">
    <Calendar v-model="date" />
    <span class="mako-muted">
      Selected:
      {{
        date
          ? date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })
          : 'None'
      }}
    </span>
  </div>
</template>
