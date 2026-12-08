<script setup lang="ts">
defineProps<{ numeric?: boolean }>();
</script>

<template>
  <th :class="numeric ? 'mako-table-num' : undefined"><slot /></th>
</template>
