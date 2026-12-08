<script setup lang="ts">
import { DialogTrigger } from 'reka-ui';

defineProps<{ asChild?: boolean }>();
</script>

<template>
  <DialogTrigger :as-child="asChild" :class="asChild ? undefined : 'mako-button'"><slot /></DialogTrigger>
</template>
