<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarImage } from '@joshbrowndev/materia-vui';
import { portrait } from '../portrait';
</script>

<template>
  <div style="display: flex; align-items: flex-end; gap: 18px">
    <Avatar size="sm"><AvatarImage :src="portrait('cloud')" alt="Cloud" /><AvatarFallback>CL</AvatarFallback></Avatar>
    <Avatar size="md"
      ><AvatarImage :src="portrait('cait-sith')" alt="Cait Sith" /><AvatarFallback>CS</AvatarFallback></Avatar
    >
    <Avatar size="lg"><AvatarImage :src="portrait('barret')" alt="Barret" /><AvatarFallback>BR</AvatarFallback></Avatar>
    <Avatar size="md"><AvatarFallback>RD</AvatarFallback></Avatar>
  </div>
</template>
