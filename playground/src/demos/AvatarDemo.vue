<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarImage } from '@joshbrowndev/materia-vui';
</script>

<template>
  <div style="display: flex; align-items: flex-end; gap: 18px">
    <Avatar size="sm"><AvatarImage src="/portraits/cloud.png" alt="Cloud" /><AvatarFallback>CL</AvatarFallback></Avatar>
    <Avatar size="md"
      ><AvatarImage src="/portraits/cait-sith.png" alt="Cait Sith" /><AvatarFallback>CS</AvatarFallback></Avatar
    >
    <Avatar size="lg"
      ><AvatarImage src="/portraits/barret.png" alt="Barret" /><AvatarFallback>BR</AvatarFallback></Avatar
    >
    <Avatar size="md"><AvatarFallback>RD</AvatarFallback></Avatar>
  </div>
</template>
