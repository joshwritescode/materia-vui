<script setup lang="ts">
import { computed } from 'vue';
import { playSound } from '../composables/sound';
import { dataAttr } from '../composables/utils';
import { SmallCaret } from './icons';
import { injectNav, injectNavItem } from './navmenu-context';

const nav = injectNav();
const itemId = injectNavItem();
const isOpen = computed(() => nav.openId.value === itemId);

function toggle() {
  playSound(isOpen.value ? 'cancel' : 'confirm');
  nav.openId.value = isOpen.value ? null : itemId;
}
</script>

<template>
  <button
    type="button"
    :aria-expanded="isOpen"
    :data-open="dataAttr(isOpen)"
    class="mako-navmenu-trigger"
    @click="toggle"
  >
    <span><slot /></span>
    <SmallCaret color="var(--mako-ink-label)" :flipped="isOpen" />
  </button>
</template>
