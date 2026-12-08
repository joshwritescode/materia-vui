<script setup lang="ts">
import { SelectTrigger } from 'reka-ui';
import { SelectCaret } from './icons';
</script>

<template>
  <SelectTrigger class="mako-select-trigger">
    <slot />
    <SelectCaret />
  </SelectTrigger>
</template>
