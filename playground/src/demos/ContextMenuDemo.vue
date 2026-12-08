<script setup lang="ts">
import { ref } from 'vue';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
  Window,
} from '@joshbrowndev/materia-vui';

const action = ref('Right-click the panel above');
</script>

<template>
  <div style="display: grid; gap: 12px; width: 100%; max-width: 420px">
    <ContextMenu @action="action = `Action: ${$event}`">
      <ContextMenuTrigger>
        <Window>
          <div style="text-align: center; padding: 14px 8px">
            <div>Buster Sword</div>
            <div class="mako-muted">Right-click for commands</div>
          </div>
        </Window>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem value="Equip">Equip</ContextMenuItem>
        <ContextMenuItem value="Materia">Materia</ContextMenuItem>
        <ContextMenuItem value="Arrange">Arrange</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem value="Remove">Remove</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
    <span class="mako-muted">{{ action }}</span>
  </div>
</template>
