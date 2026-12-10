<script setup lang="ts">
import { Window } from '@joshbrowndev/materia-vui';
</script>

<template>
  <div style="display: grid; gap: 16px; width: 100%; max-width: 460px">
    <Window badge style="justify-self: start">Status</Window>
    <Window> Cloud has learned a new Limit Break. </Window>
    <Window compact>Compact: tighter padding for small readouts.</Window>
    <Window :corners="['#400080', '#200060', '#100040', '#000010']">
      Custom corners paint a four-corner gradient, like Config → Window Color.
    </Window>
  </div>
</template>
