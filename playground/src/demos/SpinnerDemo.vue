<script setup lang="ts">
import { Button, Spinner, Window } from '@joshbrowndev/materia-vui';
</script>

<template>
  <div style="display: grid; gap: 14px; place-items: center">
    <Window compact>
      <div style="display: flex; align-items: center; gap: 14px">
        <Spinner label="Loading save data" />
        <span>Loading Save Data...</span>
      </div>
    </Window>
    <Button disabled>
      <Spinner label="Saving" />
      <span style="margin-left: 10px">Saving...</span>
    </Button>
  </div>
</template>
