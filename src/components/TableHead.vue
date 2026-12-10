<script setup lang="ts">
defineProps<{
  /** Right-align the header to match numeric cells. */
  numeric?: boolean;
}>();
</script>

<template>
  <th :class="numeric ? 'mako-table-num' : undefined"><slot /></th>
</template>
