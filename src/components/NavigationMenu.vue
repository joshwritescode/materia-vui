<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import { playSound } from '../composables/sound';
import { provideNav } from './navmenu-context';

withDefaults(
  defineProps<{
    /** Accessible name for the navigation landmark. */
    ariaLabel?: string;
  }>(),
  { ariaLabel: 'Main navigation' },
);

const openId = ref<string | null>(null);
const nav = ref<HTMLElement>();
provideNav({ openId });

watchEffect((onCleanup) => {
  if (!openId.value || typeof document === 'undefined') return;
  const onPointerDown = (e: PointerEvent) => {
    if (nav.value && !nav.value.contains(e.target as Node)) openId.value = null;
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      playSound('cancel');
      openId.value = null;
    }
  };
  document.addEventListener('pointerdown', onPointerDown);
  document.addEventListener('keydown', onKeyDown);
  onCleanup(() => {
    document.removeEventListener('pointerdown', onPointerDown);
    document.removeEventListener('keydown', onKeyDown);
  });
});
</script>

<template>
  <nav ref="nav" :aria-label="ariaLabel" class="mako-window mako-navmenu"><slot /></nav>
</template>
