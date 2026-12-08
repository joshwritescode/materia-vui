<script setup lang="ts">
import { ref } from 'vue'
import { Slider, Window } from '@joshbrowndev/materia-vui'

const battleSpeed = ref(52)
const msgSpeed = ref(70)
</script>

<template>
  <Window style="display: grid; gap: 14px; width: 100%; max-width: 520px">
    <div style="display: grid; grid-template-columns: 190px 1fr; gap: 12px; align-items: center">
      <span class="mako-label--regular">Battle speed</span>
      <Slider v-model="battleSpeed" aria-label="Battle speed" min-label="Fast" max-label="Slow" />
    </div>
    <div style="display: grid; grid-template-columns: 190px 1fr; gap: 12px; align-items: center">
      <span class="mako-label--regular">Field message</span>
      <Slider v-model="msgSpeed" aria-label="Field message speed" min-label="Fast" max-label="Slow" />
    </div>
    <div class="docs-state-readout">Battle: {{ battleSpeed }} · Field message: {{ msgSpeed }}</div>
  </Window>
</template>
