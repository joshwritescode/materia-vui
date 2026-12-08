<script setup lang="ts">
import { ref } from 'vue';
import { Input, Label, Window } from '@joshbrowndev/materia-vui';
import { portrait } from '../portrait';

const name = ref('Cloud');
</script>

<template>
  <div style="display: grid; gap: 0; width: 100%; max-width: 460px">
    <Window compact>
      <Label for="hero-name" style="color: var(--mako-ink); margin: 0">Please enter a name.</Label>
    </Window>
    <Window style="display: flex; align-items: center; gap: 22px; padding: 14px 20px">
      <div class="mako-portrait" style="width: 74px; height: 82px; flex-shrink: 0">
        <img :src="portrait('cloud')" alt="Cloud" />
      </div>
      <div style="flex: 1">
        <Input id="hero-name" v-model="name" placeholder="Enter name" />
      </div>
    </Window>
  </div>
</template>
