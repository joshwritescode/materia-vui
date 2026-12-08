<script setup lang="ts">
import { computed, ref } from 'vue';
import { Field, FieldDescription, FieldError, FieldLabel, Input, Window } from '@joshbrowndev/materia-vui';

const name = ref('Cloud');
const gil = ref('99999');
const tooHigh = computed(() => Number(gil.value) > 47957);
</script>

<template>
  <Window style="width: 100%; max-width: 420px; display: grid; gap: 18px">
    <Field>
      <FieldLabel for="field-name">Character Name</FieldLabel>
      <Input id="field-name" v-model="name" />
      <FieldDescription>Displayed in battle and menu screens.</FieldDescription>
    </Field>
    <Field>
      <FieldLabel for="field-gil">Shop Bid (Gil)</FieldLabel>
      <Input id="field-gil" v-model="gil" />
      <FieldError v-if="tooHigh">Insufficient Gil (Available: 47957 G).</FieldError>
      <FieldDescription v-else>Within available party Gil.</FieldDescription>
    </Field>
  </Window>
</template>
