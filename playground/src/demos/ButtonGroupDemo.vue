<script setup lang="ts">
import { ref } from 'vue';
import { Button, ButtonGroup } from '@joshbrowndev/materia-vui';

const selected = ref('Attack');
</script>

<template>
  <div style="display: grid; gap: 16px; place-items: center">
    <ButtonGroup>
      <Button v-for="cmd in ['Attack', 'Magic', 'Item']" :key="cmd" @click="selected = cmd">{{ cmd }}</Button>
    </ButtonGroup>
    <span class="mako-muted">Last pressed: {{ selected }}</span>
  </div>
</template>
