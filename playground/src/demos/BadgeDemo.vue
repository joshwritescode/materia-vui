<script setup lang="ts">
import { Badge } from '@joshbrowndev/materia-vui';
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center">
    <Badge>Status</Badge>
    <Badge variant="cyan">FILE 01</Badge>
    <Badge variant="yellow">LIMIT READY</Badge>
    <Badge variant="destructive">KO</Badge>
  </div>
</template>
