<script setup lang="ts">
import { Counter } from '@joshbrowndev/materia-vui';
</script>

<template>
  <Counter
    style="min-width: 240px"
    :items="[
      { label: 'Time', value: '30:30' },
      { label: 'Gil', value: 47957 },
    ]"
  />
</template>
