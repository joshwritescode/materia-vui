<script setup lang="ts">
import { ref } from 'vue'
import { Button } from '@joshbrowndev/materia-vui'

const clicks = ref(0)
</script>

<template>
  <div style="display: grid; gap: 16px; place-items: center">
    <div style="display: flex; flex-wrap: wrap; gap: 20px; align-items: center">
      <Button @click="clicks++">Confirm</Button>
      <Button variant="ghost" @click="clicks++">Ghost Action</Button>
      <Button variant="destructive" @click="clicks++">Escape</Button>
      <Button disabled>Save</Button>
    </div>
    <div style="display: flex; gap: 20px; align-items: center">
      <Button size="sm" @click="clicks++">Small</Button>
      <Button size="md" @click="clicks++">Default</Button>
      <Button size="lg" @click="clicks++">Large</Button>
    </div>
    <div class="docs-state-readout">Clicks: {{ clicks }}</div>
  </div>
</template>
