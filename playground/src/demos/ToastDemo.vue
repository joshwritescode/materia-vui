<script setup lang="ts">
import { onBeforeUnmount } from 'vue';
import { Button, Toaster, createToaster } from '@joshbrowndev/materia-vui';

const toaster = createToaster();
onBeforeUnmount(() => toaster.dismiss());

const showToast = () => toaster('Received "Sniper CR" !', { description: 'Added to inventory.' });
const showWithAction = () =>
  toaster('Saved to FILE 01', {
    description: 'Rocket Launch Pad Area · 30:30',
    action: { label: 'OK', onAction: () => {} },
  });
</script>

<template>
  <div style="display: flex; gap: 16px">
    <Button :sound="false" @click="showToast">Show Toast</Button>
    <Button variant="ghost" :sound="false" @click="showWithAction">With Action</Button>
  </div>
  <Toaster :toaster="toaster" />
</template>
