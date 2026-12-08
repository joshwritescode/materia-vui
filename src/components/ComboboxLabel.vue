<script setup lang="ts">
import { Label } from 'reka-ui';
import { injectComboboxInputId } from './combobox-context';

const inputId = injectComboboxInputId();
</script>

<template>
  <Label :for="inputId" class="mako-field-label"><slot /></Label>
</template>
