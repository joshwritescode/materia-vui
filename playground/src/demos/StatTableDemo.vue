<script setup lang="ts">
import { StatTable, Window } from '@joshbrowndev/materia-vui';
</script>

<template>
  <Window style="min-width: 260px">
    <StatTable
      :rows="[
        { label: 'Strength', value: 63, delta: 5 },
        { label: 'Dexterity', value: 51 },
        { label: 'Vitality', value: 48, delta: -2 },
        { label: 'Magic', value: 44 },
        { label: 'Spirit', value: 40 },
        { label: 'Luck', value: 23 },
      ]"
    />
  </Window>
</template>
