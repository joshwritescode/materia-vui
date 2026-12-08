<script setup lang="ts">
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@joshbrowndev/materia-vui';
</script>

<template>
  <Collapsible default-open style="width: 100%; max-width: 440px">
    <CollapsibleTrigger>Equipment Details</CollapsibleTrigger>
    <CollapsibleContent>
      <div style="display: grid; gap: 4px">
        <div>Weapon · Buster Sword (ATK +18)</div>
        <div>Armor · Bronze Bangle (DEF +8)</div>
        <div>Accessory · Power Wrist (STR +10)</div>
      </div>
    </CollapsibleContent>
  </Collapsible>
</template>
