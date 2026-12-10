<script setup lang="ts">
import { ref } from 'vue';
import { Button, Gauge, Window } from '@joshbrowndev/materia-vui';

const pct = ref(0.68);
const of = (max: number) => Math.round(pct.value * max);
</script>

<template>
  <div style="display: grid; gap: 16px; width: 100%; max-width: 420px">
    <Window style="display: grid; gap: 14px">
      <Gauge variant="hp" label="HP" :value="of(2345)" :max="2345" />
      <Gauge variant="mp" label="MP" :value="of(559)" :max="559" />
      <Gauge variant="exp" label="next level" :value="of(100)" />
      <Gauge variant="limit" label="LIMIT" :value="of(100)" />
      <Gauge variant="atb" label="TIME" :value="of(100)" />
    </Window>
    <div style="display: flex; gap: 12px; justify-content: center">
      <Button size="sm" @click="pct = Math.max(0, pct - 0.2)">-20%</Button>
      <Button size="sm" @click="pct = Math.min(1, pct + 0.2)">+20%</Button>
    </div>
  </div>
</template>
