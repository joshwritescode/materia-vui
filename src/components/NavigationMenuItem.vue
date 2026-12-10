<script setup lang="ts">
import { provideNavItem } from './navmenu-context';

const props = defineProps<{
  /** Unique value identifying this item. */
  value: string;
}>();
provideNavItem(props.value);
</script>

<template>
  <div class="mako-navmenu-item"><slot /></div>
</template>
