<script setup lang="ts">
import { computed } from 'vue';
import { dataAttr } from '../composables/utils';
import { injectOTP } from './otp-context';

const props = defineProps<{
  /** Position of the character this slot shows, starting at 0. */
  index: number;
}>();
const ctx = injectOTP();
const char = computed(() => ctx.chars.value[props.index] ?? '');
const active = computed(() => ctx.activeIndex.value === props.index);
</script>

<template>
  <div aria-hidden="true" :data-active="dataAttr(active)" class="mako-otp-slot">{{ char }}</div>
</template>
