<script setup lang="ts">
defineProps<{ numeric?: boolean }>();
</script>

<template>
  <td :class="numeric ? 'mako-table-num' : undefined"><slot /></td>
</template>
