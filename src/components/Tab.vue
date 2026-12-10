<script setup lang="ts">
import { injectTabsRootContext, TabsTrigger } from 'reka-ui';
import { computed } from 'vue';
import { dataAttr } from '../composables/utils';

export interface TabProps {
  /** Value of the panel this tab shows. */
  value: string;
  /** Disable this tab. */
  disabled?: boolean;
}

const props = defineProps<TabProps>();
const ctx = injectTabsRootContext();
const selected = computed(() => ctx.modelValue.value === props.value);
</script>

<template>
  <TabsTrigger :value="value" :disabled="disabled" :data-selected="dataAttr(selected)" class="mako-tabs-tab">
    <slot />
  </TabsTrigger>
</template>
