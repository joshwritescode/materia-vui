<script setup lang="ts">
import { ref } from 'vue';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from '@joshbrowndev/materia-vui';

const dest = ref('Select a destination');
const MENUS = [
  {
    value: 'party',
    label: 'Party',
    links: [
      { href: '#status', title: 'Status', desc: 'Inspect HP, MP, and Limit level' },
      { href: '#materia', title: 'Materia', desc: 'Link Magic, Support, and Summons' },
    ],
  },
  {
    value: 'world',
    label: 'Locations',
    links: [
      { href: '#midgar', title: 'Midgar', desc: 'Sector 7 Slums & Shinra HQ' },
      { href: '#gold-saucer', title: 'Gold Saucer', desc: 'Battle Square & Chocobo Racing' },
    ],
  },
];
</script>

<template>
  <div style="display: grid; gap: 12px; place-items: center">
    <NavigationMenu>
      <NavigationMenuItem v-for="menu in MENUS" :key="menu.value" :value="menu.value">
        <NavigationMenuTrigger>{{ menu.label }}</NavigationMenuTrigger>
        <NavigationMenuContent>
          <div style="display: grid; gap: 4px">
            <NavigationMenuLink
              v-for="link in menu.links"
              :key="link.href"
              :href="link.href"
              @click="
                (e: MouseEvent) => {
                  e.preventDefault();
                  dest = `${menu.label} -> ${link.title}`;
                }
              "
            >
              <span>{{ link.title }}</span>
              <span class="mako-muted">{{ link.desc }}</span>
            </NavigationMenuLink>
          </div>
        </NavigationMenuContent>
      </NavigationMenuItem>
    </NavigationMenu>
    <span class="mako-muted">{{ dest }}</span>
  </div>
</template>
