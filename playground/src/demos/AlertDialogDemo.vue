<script setup lang="ts">
import { ref } from 'vue';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@joshbrowndev/materia-vui';

const result = ref('Waiting for action...');
</script>

<template>
  <div style="display: grid; place-items: center; gap: 12px">
    <AlertDialog>
      <AlertDialogTrigger>Overwrite FILE 01</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>Overwrite save file?</AlertDialogTitle>
        <AlertDialogDescription>FILE 01 (Rocket Launch Pad Area, 30:30) will be replaced.</AlertDialogDescription>
        <div style="display: flex; gap: 18px">
          <AlertDialogAction @click="result = 'Saved to FILE 01.'">Yes</AlertDialogAction>
          <AlertDialogCancel @click="result = 'Cancelled.'">No</AlertDialogCancel>
        </div>
      </AlertDialogContent>
    </AlertDialog>
    <div class="mako-muted">Status: {{ result }}</div>
  </div>
</template>
