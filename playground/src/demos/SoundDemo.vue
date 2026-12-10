<script setup lang="ts">
import { Button, Switch, Label, Window, playSound, useSound, type SoundName } from '@joshbrowndev/materia-vui';

const sound = useSound();
const SOUNDS: SoundName[] = [
  'cursor',
  'confirm',
  'cancel',
  'modalOpen',
  'toggleOn',
  'toggleOff',
  'toast',
  'error',
  'save',
];
</script>

<template>
  <Window style="display: grid; gap: 16px; width: 100%; max-width: 520px">
    <div style="display: flex; align-items: center; gap: 12px">
      <Switch id="sound-demo-enabled" :model-value="sound.enabled" @update:model-value="sound.setEnabled" />
      <Label for="sound-demo-enabled">Sound effects</Label>
    </div>
    <div style="display: flex; flex-wrap: wrap; gap: 10px">
      <Button v-for="name in SOUNDS" :key="name" size="sm" :sound="false" @click="playSound(name)">{{ name }}</Button>
    </div>
  </Window>
</template>
