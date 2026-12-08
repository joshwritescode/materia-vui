<script setup lang="ts">
import { ref } from 'vue';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@joshbrowndev/materia-vui';

const sort = ref('field');
const options = [
  ['customize', 'Customize'],
  ['field', 'Field'],
  ['battle', 'Battle'],
  ['throw', 'Throw'],
  ['type', 'Type'],
  ['name', 'Name'],
  ['most', 'Most'],
  ['least', 'Least'],
] as const;
</script>

<template>
  <div style="display: grid; place-items: center; gap: 12px">
    <Select v-model="sort">
      <SelectTrigger aria-label="Arrange items by"><SelectValue placeholder="Arrange..." /></SelectTrigger>
      <SelectContent>
        <SelectItem v-for="[value, label] in options" :key="value" :value="value">{{ label }}</SelectItem>
      </SelectContent>
    </Select>
    <div class="mako-muted">Selected: {{ sort }}</div>
  </div>
</template>
