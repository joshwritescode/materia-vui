<script setup lang="ts">
import { computed, ref } from 'vue';
import { Button, DialogBox } from '@joshbrowndev/materia-vui';

const LINES = [
  { speaker: 'Barret', text: 'Hey! Newcomer! Don’t go wanderin’ off!' },
  { speaker: 'Tifa', text: 'Cloud, you made it! Welcome back.' },
  { speaker: 'Cloud', text: '…Let’s mosey.' },
];
const index = ref(0);
const line = computed(() => LINES[index.value]);
</script>

<template>
  <div style="display: grid; gap: 14px; width: 100%; max-width: 520px">
    <DialogBox :speaker="line.speaker" :text="line.text" typewriter />
    <Button size="sm" style="justify-self: end" @click="index = (index + 1) % LINES.length">Next</Button>
  </div>
</template>
