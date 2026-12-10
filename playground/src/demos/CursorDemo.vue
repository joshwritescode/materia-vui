<script setup lang="ts">
import { Cursor, Window } from '@joshbrowndev/materia-vui';
</script>

<template>
  <Window style="display: grid; gap: 10px; min-width: 220px">
    <div style="display: flex; align-items: center; gap: 10px"><Cursor />Item</div>
    <div style="display: flex; align-items: center; gap: 10px"><Cursor style="visibility: hidden" />Magic</div>
    <div style="display: flex; align-items: center; gap: 10px"><Cursor :animated="false" />Still cursor</div>
  </Window>
</template>
