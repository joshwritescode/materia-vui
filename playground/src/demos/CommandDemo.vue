<script setup lang="ts">
import { ref } from 'vue'
import { Command, CommandItem, Window } from '@joshbrowndev/materia-vui'

const picked = ref<string | null>('item')
</script>

<template>
  <div style="display: grid; place-items: center; gap: 12px">
    <Window compact style="width: 200px; padding-left: 18px">
      <Command v-model="picked" aria-label="Main Menu">
        <CommandItem value="item">Item</CommandItem>
        <CommandItem value="magic">Magic</CommandItem>
        <CommandItem value="materia">Materia</CommandItem>
        <CommandItem value="equip">Equip</CommandItem>
        <CommandItem value="status">Status</CommandItem>
        <CommandItem value="save" disabled>Save</CommandItem>
      </Command>
    </Window>
    <div class="docs-state-readout">Selected: {{ picked ?? 'none' }} (use ↑ / ↓ + Enter)</div>
  </div>
</template>
