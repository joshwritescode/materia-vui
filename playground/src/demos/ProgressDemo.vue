<script setup lang="ts">
import { ref } from 'vue';
import { Button, Gauge, Progress, Window } from '@joshbrowndev/materia-vui';

const val = ref(68);
</script>

<template>
  <div style="display: grid; gap: 16px; width: 100%; max-width: 420px">
    <Window style="display: grid; gap: 14px">
      <Gauge variant="hp" label="HP" :value="Math.round((val / 100) * 2345)" :max="2345" />
      <Gauge variant="mp" label="MP" :value="Math.round((val / 100) * 559)" :max="559" />
      <Progress variant="exp" label="next level" :value="val" />
      <Progress variant="limit" label="Limit" :value="val" />
      <Progress variant="atb" label="TIME" :value="val" />
    </Window>
    <div style="display: flex; gap: 12px; justify-content: center">
      <Button size="sm" @click="val = Math.max(0, val - 20)">-20%</Button>
      <Button size="sm" @click="val = Math.min(100, val + 20)">+20%</Button>
    </div>
  </div>
</template>
