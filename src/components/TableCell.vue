<script setup lang="ts">
defineProps<{
  /** Right-align the cell in the tabular number font. */
  numeric?: boolean;
}>();
</script>

<template>
  <td :class="numeric ? 'mako-table-num' : undefined"><slot /></td>
</template>
