<script setup lang="ts">
import { ref } from 'vue';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@joshbrowndev/materia-vui';

const last = ref('None');
</script>

<template>
  <div style="display: grid; place-items: center; gap: 12px">
    <DropdownMenu @action="last = $event">
      <DropdownMenuTrigger>Arrange</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Sort By</DropdownMenuLabel>
        <DropdownMenuItem value="Field">Field</DropdownMenuItem>
        <DropdownMenuItem value="Battle">Battle</DropdownMenuItem>
        <DropdownMenuItem value="Type">Type</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem value="Most">Most</DropdownMenuItem>
        <DropdownMenuItem value="Least" disabled>Least</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
    <div class="mako-muted">Last action: {{ last }}</div>
  </div>
</template>
