<script setup lang="ts">
import Window, { type WindowProps } from './Window.vue';

const props = defineProps<WindowProps>();
</script>

<template>
  <Window v-bind="props" class="mako-card"><slot /></Window>
</template>
