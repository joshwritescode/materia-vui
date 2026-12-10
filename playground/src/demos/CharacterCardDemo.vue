<script setup lang="ts">
import { CharacterCard, Window } from '@joshbrowndev/materia-vui';
import { portrait } from '../portrait';
</script>

<template>
  <Window style="display: grid; gap: 18px; width: 100%; max-width: 620px">
    <CharacterCard
      name="Cloud"
      :level="36"
      :hp="1756"
      :max-hp="1756"
      :mp="263"
      :max-mp="263"
      :exp-percent="72"
      :limit-percent="100"
      :limit-level="2"
      :portrait="portrait('cloud')"
    />
    <CharacterCard
      name="Barret"
      :level="34"
      :hp="412"
      :max-hp="1960"
      :mp="198"
      :max-mp="215"
      :exp-percent="40"
      :limit-percent="68"
      :portrait="portrait('barret')"
    />
    <CharacterCard name="Vincent" :level="31" :hp="0" :max-hp="1620" :mp="0" :max-mp="280" />
  </Window>
</template>
