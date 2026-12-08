<script setup lang="ts">
import { ref } from 'vue';
import { Switch, Window } from '@joshbrowndev/materia-vui';

const stereo = ref(true);
const memory = ref(false);
</script>

<template>
  <Window style="display: grid; gap: 12px; min-width: 360px">
    <div style="display: grid; grid-template-columns: 140px 1fr; align-items: center">
      <span class="mako-label--regular">Sound</span>
      <Switch v-model="stereo" aria-label="Sound" off-label="Mono" on-label="Stereo" />
    </div>
    <div style="display: grid; grid-template-columns: 140px 1fr; align-items: center">
      <span class="mako-label--regular">Cursor</span>
      <Switch v-model="memory" aria-label="Cursor" off-label="Initial" on-label="Memory" />
    </div>
  </Window>
</template>
