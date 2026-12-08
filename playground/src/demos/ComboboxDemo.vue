<script setup lang="ts">
import { ref } from 'vue';
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  Window,
} from '@joshbrowndev/materia-vui';

const value = ref('Fire');
const materia = ['Fire', 'Ice', 'Bolt', 'Restore', 'All', 'Enemy Skill', 'Bahamut'];
</script>

<template>
  <div style="display: grid; gap: 12px; width: 100%; max-width: 360px">
    <Window>
      <Combobox v-model="value">
        <ComboboxLabel>Equip Materia</ComboboxLabel>
        <ComboboxInput placeholder="Search Materia..." />
        <ComboboxContent>
          <ComboboxItem v-for="m in materia" :key="m" :value="m">{{ m }}</ComboboxItem>
        </ComboboxContent>
      </Combobox>
    </Window>
    <span class="mako-muted">Selected: {{ value || 'None' }}</span>
  </div>
</template>
