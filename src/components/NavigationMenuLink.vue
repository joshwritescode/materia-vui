<script setup lang="ts">
import { playSound } from '../composables/sound';
import { injectNav } from './navmenu-context';

defineProps<{
  /** Link URL. */
  href?: string;
}>();
const emit = defineEmits<{ click: [event: MouseEvent] }>();
const nav = injectNav();

function onClick(event: MouseEvent) {
  playSound('confirm');
  emit('click', event);
  nav.openId.value = null;
}
</script>

<template>
  <a :href="href" class="mako-navmenu-link" @click="onClick"><slot /></a>
</template>
