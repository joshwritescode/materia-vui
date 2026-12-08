<script setup lang="ts">
import { TabsContent } from 'reka-ui';

export interface TabsPanelProps {
  value: string;
}

defineProps<TabsPanelProps>();
</script>

<template>
  <TabsContent :value="value" class="mako-window"><slot /></TabsContent>
</template>
