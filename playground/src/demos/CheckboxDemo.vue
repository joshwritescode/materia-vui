<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox, Window } from '@joshbrowndev/materia-vui';

const allLinked = ref(true);
const autoSave = ref(false);
</script>

<template>
  <Window style="display: grid; gap: 12px; min-width: 320px">
    <Checkbox v-model="allLinked">Link All Materia</Checkbox>
    <Checkbox v-model="autoSave">Auto-arrange Inventory</Checkbox>
    <Checkbox disabled>Master Command (Locked)</Checkbox>
  </Window>
</template>
