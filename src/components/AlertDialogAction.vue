<script setup lang="ts">
import { AlertDialogAction } from 'reka-ui';
import { playSound } from '../composables/sound';

const emit = defineEmits<{ click: [event: MouseEvent] }>();

function onClick(event: MouseEvent) {
  playSound('confirm');
  emit('click', event);
}
</script>

<template>
  <AlertDialogAction class="mako-button mako-button--ghost" @click="onClick"><slot /></AlertDialogAction>
</template>
