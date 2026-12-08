<script setup lang="ts">
import { injectNav, injectNavItem } from './navmenu-context';

const nav = injectNav();
const itemId = injectNavItem();
</script>

<template>
  <div v-if="nav.openId.value === itemId" class="mako-window mako-navmenu-panel"><slot /></div>
</template>
