<script setup lang="ts">
import { Button, Tooltip, TooltipContent, TooltipTrigger } from '@joshbrowndev/materia-vui';
</script>

<template>
  <div style="display: flex; gap: 20px">
    <Tooltip>
      <TooltipTrigger as-child><Button>Cure3</Button></TooltipTrigger>
      <TooltipContent>Restores HP to all allies (MP: 64)</TooltipContent>
    </Tooltip>
    <Tooltip>
      <TooltipTrigger as-child><Button variant="ghost">PHS</Button></TooltipTrigger>
      <TooltipContent>Party Hailing System</TooltipContent>
    </Tooltip>
  </div>
</template>
