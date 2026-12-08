<script setup lang="ts">
import { ref } from 'vue';
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from '@joshbrowndev/materia-vui';

const last = ref('Select a menu command');
</script>

<template>
  <div style="display: grid; gap: 12px; place-items: center">
    <Menubar aria-label="Main commands">
      <MenubarMenu @action="last = `Item -> ${$event}`">
        <MenubarTrigger>Item</MenubarTrigger>
        <MenubarContent>
          <MenubarItem value="Use">Use</MenubarItem>
          <MenubarItem value="Arrange">Arrange</MenubarItem>
          <MenubarSeparator />
          <MenubarItem value="Key Items">Key Items</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu @action="last = `Magic -> ${$event}`">
        <MenubarTrigger>Magic</MenubarTrigger>
        <MenubarContent>
          <MenubarItem v-for="m in ['Restore', 'Fire', 'Ice', 'Bolt']" :key="m" :value="m">{{ m }}</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu @action="last = `Equip -> ${$event}`">
        <MenubarTrigger>Equip</MenubarTrigger>
        <MenubarContent>
          <MenubarItem v-for="m in ['Weapon', 'Armor', 'Accessory']" :key="m" :value="m">{{ m }}</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
    <span class="mako-muted">{{ last }}</span>
  </div>
</template>
