<script setup lang="ts">
import { Separator, Window } from '@joshbrowndev/materia-vui';
</script>

<template>
  <Window style="width: 100%; max-width: 460px; display: grid; gap: 8px">
    <div>Gained gil and item(s).</div>
    <Separator />
    <div style="display: grid; grid-template-columns: 1fr auto 1fr; gap: 14px; align-items: center">
      <div class="mako-stat-row"><span>Gained gil</span><span class="mako-num">625G</span></div>
      <Separator orientation="vertical" />
      <div class="mako-stat-row"><span>Gil</span><span class="mako-num">67256G</span></div>
    </div>
  </Window>
</template>
