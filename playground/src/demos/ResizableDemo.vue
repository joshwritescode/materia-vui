<script setup lang="ts">
import { ref } from 'vue';
import { Command, CommandItem, ResizablePanelGroup } from '@joshbrowndev/materia-vui';

const details: Record<string, { stats: string; notes: string }> = {
  'Buster Sword': {
    stats: 'ATK +18 · 2 Linked Slots · Growth: Normal',
    notes: "Cloud's starting broadsword. Balanced early-game Materia pairing.",
  },
  Hardedge: {
    stats: 'ATK +32 · 4 Slots (1 Linked) · Growth: Normal',
    notes: 'Stolen from SOLDIER:3rd in Shinra HQ. High physical attack.',
  },
  'Force Stealer': {
    stats: 'ATK +36 · 3 Unlinked Slots · Growth: Double',
    notes: 'Doubles AP earned by equipped Materia after every battle.',
  },
};
const selected = ref('Buster Sword');
</script>

<template>
  <ResizablePanelGroup
    direction="vertical"
    :default-split="62"
    bare-first
    style="width: 100%; max-width: 600px; height: 320px"
  >
    <ResizablePanelGroup direction="horizontal" :default-split="42" style="width: 100%; height: 100%; min-height: 0">
      <Command
        aria-label="Weapons"
        :model-value="selected"
        @update:model-value="
          (v) => {
            if (v) selected = v;
          }
        "
      >
        <CommandItem v-for="name in Object.keys(details)" :key="name" :value="name">{{ name }}</CommandItem>
      </Command>
      <div style="display: grid; gap: 6px">
        <div style="color: var(--mako-ink-label)">{{ selected }}</div>
        <div>{{ details[selected].stats }}</div>
      </div>
    </ResizablePanelGroup>
    <div style="display: grid; gap: 4px">
      <div style="color: var(--mako-ink-label)">Description</div>
      <div>{{ details[selected].notes }}</div>
      <div class="mako-muted">Drag the vertical or horizontal metallic seams to resize.</div>
    </div>
  </ResizablePanelGroup>
</template>
