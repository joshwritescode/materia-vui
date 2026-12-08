<script setup lang="ts">
import { ref } from 'vue';
import { Label, Textarea, Window } from '@joshbrowndev/materia-vui';

const note = ref('Sector 7 slums.\nMeet at Seventh Heaven.');
</script>

<template>
  <Window style="width: 100%; max-width: 440px; display: grid; gap: 6px">
    <Label for="field-note">Field Note</Label>
    <Textarea id="field-note" v-model="note" placeholder="Write a message..." />
  </Window>
</template>
