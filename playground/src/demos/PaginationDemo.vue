<script setup lang="ts">
import { ref } from 'vue';
import { Pagination } from '@joshbrowndev/materia-vui';

const page = ref(1);
</script>

<template>
  <div style="display: grid; gap: 12px; place-items: center">
    <Pagination v-model:page="page" :page-count="10" />
    <span class="mako-muted">Page {{ page }} of 10</span>
  </div>
</template>
