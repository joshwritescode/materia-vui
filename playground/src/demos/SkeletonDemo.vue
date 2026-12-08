<script setup lang="ts">
import { Skeleton, Window } from '@joshbrowndev/materia-vui';
</script>

<template>
  <Window style="width: 100%; max-width: 440px">
    <div style="display: flex; gap: 16px; align-items: center">
      <Skeleton :width="94" :height="104" />
      <div style="flex: 1; display: grid; gap: 10px">
        <Skeleton width="55%" :height="22" />
        <Skeleton width="85%" :height="18" />
        <Skeleton width="100%" :height="14" />
        <Skeleton width="72%" :height="14" />
      </div>
    </div>
  </Window>
</template>
