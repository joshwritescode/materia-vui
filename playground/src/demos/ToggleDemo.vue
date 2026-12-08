<script setup lang="ts">
import { ref } from 'vue'
import { Toggle, ToggleGroup, Window } from '@joshbrowndev/materia-vui'

const modes = ref(['restore'])
</script>

<template>
  <Window style="display: grid; gap: 14px">
    <div>
      <div class="mako-label--regular" style="margin-bottom: 4px">Magic Order (multi-toggle)</div>
      <ToggleGroup v-model="modes" aria-label="Magic categories" multiple>
        <Toggle value="restore">restore</Toggle>
        <Toggle value="attack">attack</Toggle>
        <Toggle value="indirect">indirect</Toggle>
      </ToggleGroup>
    </div>
    <div class="docs-state-readout">Active: {{ modes.join(', ') || 'none' }}</div>
  </Window>
</template>
