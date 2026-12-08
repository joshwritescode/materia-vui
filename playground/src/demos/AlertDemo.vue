<script setup lang="ts">
import { Alert, AlertDescription, AlertTitle } from '@joshbrowndev/materia-vui';
</script>

<template>
  <div style="display: grid; gap: 14px; width: 100%; max-width: 460px">
    <Alert>
      <AlertTitle>Item Acquired</AlertTitle>
      <AlertDescription>Received "Sniper CR" !</AlertDescription>
    </Alert>
    <Alert variant="warning">
      <AlertTitle>Low HP</AlertTitle>
      <AlertDescription>Cloud's HP is below 25%.</AlertDescription>
    </Alert>
    <Alert variant="destructive">
      <AlertTitle>Game over......</AlertTitle>
      <AlertDescription>All party members have fallen.</AlertDescription>
    </Alert>
  </div>
</template>
