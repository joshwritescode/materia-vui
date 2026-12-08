<script setup lang="ts">
import { ref } from 'vue';
import { RadioGroup, RadioGroupItem, Separator, Window } from '@joshbrowndev/materia-vui';

const atb = ref('recommended');
const slot = ref('slot1');
</script>

<template>
  <Window style="display: grid; gap: 20px; min-width: 380px">
    <div>
      <div class="mako-label--regular" style="margin-bottom: 6px">ATB Mode</div>
      <RadioGroup v-model="atb" aria-label="ATB Mode" orientation="horizontal">
        <RadioGroupItem value="active">Active</RadioGroupItem>
        <RadioGroupItem value="recommended">Recommended</RadioGroupItem>
        <RadioGroupItem value="wait">Wait</RadioGroupItem>
      </RadioGroup>
    </div>
    <Separator />
    <div>
      <div class="mako-label--regular" style="margin-bottom: 6px">Memory Card</div>
      <RadioGroup v-model="slot" aria-label="Memory Slot">
        <RadioGroupItem value="slot1">SLOT 1</RadioGroupItem>
        <RadioGroupItem value="slot2">SLOT 2</RadioGroupItem>
      </RadioGroup>
    </div>
  </Window>
</template>
