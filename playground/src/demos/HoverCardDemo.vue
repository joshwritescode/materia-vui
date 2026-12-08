<script setup lang="ts">
import { HoverCard, HoverCardContent, HoverCardTrigger, Window } from '@joshbrowndev/materia-vui';
</script>

<template>
  <Window compact>
    <div style="display: flex; align-items: center; gap: 10px">
      <span class="mako-muted">Weapon:</span>
      <HoverCard>
        <HoverCardTrigger href="#buster-sword" @click.prevent>Buster Sword</HoverCardTrigger>
        <HoverCardContent>
          <div style="display: grid; gap: 4px">
            <div style="color: var(--mako-label)">Buster Sword</div>
            <div>Attack +18 · Hit +96%</div>
            <div class="mako-muted">Materia Slots: 2 Linked</div>
            <div class="mako-muted">Growth: Normal</div>
          </div>
        </HoverCardContent>
      </HoverCard>
    </div>
  </Window>
</template>
