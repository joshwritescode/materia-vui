<script setup lang="ts">
import { ref } from 'vue';
import { Button, FieldLabel, Input, InputGroup, InputGroupAddon, Window } from '@joshbrowndev/materia-vui';

const amount = ref('1500');
</script>

<template>
  <Window style="width: 100%; max-width: 420px; display: grid; gap: 14px">
    <FieldLabel for="ig-gil">Wager Amount</FieldLabel>
    <InputGroup>
      <InputGroupAddon>GIL</InputGroupAddon>
      <Input id="ig-gil" v-model="amount" />
      <Button size="sm" @click="amount = '9999'">Max</Button>
    </InputGroup>
  </Window>
</template>
