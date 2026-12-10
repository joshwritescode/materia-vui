<script setup lang="ts">
import { ref } from 'vue';
import { Input, Label, Window } from '@joshbrowndev/materia-vui';

const name = ref('Cloud');
</script>

<template>
  <Window style="display: grid; gap: 8px; width: 100%; max-width: 360px">
    <Label for="label-demo-name">Name</Label>
    <Input id="label-demo-name" v-model="name" />
  </Window>
</template>
