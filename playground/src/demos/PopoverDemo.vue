<script setup lang="ts">
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from '@joshbrowndev/materia-vui';
</script>

<template>
  <Popover>
    <PopoverTrigger>Inspect Item</PopoverTrigger>
    <PopoverContent>
      <PopoverTitle>Phoenix Down</PopoverTitle>
      <PopoverDescription>Restores life to a fallen ally.</PopoverDescription>
      <PopoverClose>Close</PopoverClose>
    </PopoverContent>
  </Popover>
</template>
