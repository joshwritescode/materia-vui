<script setup lang="ts">
import { AlertDialogTrigger } from 'reka-ui';

defineProps<{ asChild?: boolean }>();
</script>

<template>
  <AlertDialogTrigger :as-child="asChild" :class="asChild ? undefined : 'mako-button'"><slot /></AlertDialogTrigger>
</template>
